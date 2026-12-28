using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;
using System.IO;
using System.Diagnostics;
using System.Threading.Tasks;
class Lake {
 const int W=1728,H=720,N=288;
 const double TAU=Math.PI*2;
 static double S(double x){return Math.Sin(x);}
 static double C(double x){return Math.Cos(x);}
 static double Sat(double x){return Math.Max(0,Math.Min(1,x));}
 static double Loop(double x){return x-Math.Floor(x);}
 static float F(double x){return (float)x;}
 static bool night;
 static byte[] plate=new byte[W*H*3];
 static float[] p1=new float[W*H],p2=new float[W*H],p3=new float[W*H],fall=new float[W*H];
 static double[] sinus=new double[65536];
 static double wave(double radians){return sinus[((int)(radians*10430.37835))&65535];}
 static void prepare(){
  for(int i=0;i<sinus.Length;i++)sinus[i]=S(i*TAU/65536);
  using(Bitmap src=new Bitmap("monica/dist/"+(night?"night":"lake")+".png"))
  using(Bitmap bmp=new Bitmap(W,H,PixelFormat.Format24bppRgb)){
   using(Graphics g=Graphics.FromImage(bmp)){
    g.InterpolationMode=InterpolationMode.HighQualityBicubic;
    g.DrawImage(src,0,0,W,H);
   }
   var data=bmp.LockBits(new Rectangle(0,0,W,H),ImageLockMode.ReadOnly,PixelFormat.Format24bppRgb);
   System.Runtime.InteropServices.Marshal.Copy(data.Scan0,plate,0,plate.Length);bmp.UnlockBits(data);
  }
  for(int y=490;y<H;y++)for(int x=0;x<W;x++){
   int a=y*W+x;
   double shore=514+35*Sat((x-960)/126.0)+45*Sat((x-1490)/200.0);
   double v=Sat((y-shore)/45)*Sat((H-1-y)/6)*Sat((x-70)/215.0);
   double z=6700.0/(y-418.0),u=(x-864)*z/1240;
   p1[a]=F(z*2.33+u*0.35+S(u*.85+z*.39)*.83);
   p2[a]=F(z*3.93-u*.92+S(z+.8*u)*1.6);
   p3[a]=F(z*6.17+u*1.9+2*S(z*.68+u*.5));
   fall[a]=F(v*(y-450)/260.0);
  }
 }
 static void water(byte[] dest,double t){
  Buffer.BlockCopy(plate,0,dest,0,dest.Length);
  for(int i=510*W;i<W*H;i++){
   double v=fall[i];if(v<.002)continue;
   double n1=wave(p1[i]+t*8),n2=wave(p2[i]-t*11),n3=wave(p3[i]+t*14);
   double slope=(n1*2.35+n2*1.15+n3*.55)*v;
   double y=i/W+slope;
   int sy=Math.Min(H-2,(int)y),k=(sy*W+i%W)*3;
   double mix=y-sy,glint=v*Math.Max(0,(n1+n2*.71+n3*.65)-1.78)*(night?21:30);
   for(int c=0;c<3;c++,k++)dest[i*3+c]=(byte)Math.Min(255,plate[k]*(1-mix)+plate[k+W*3]*mix+glint);
  }
 }
 static void halo(Graphics g,double x,double y,double radius,int alpha,Color color){
  if(alpha<1)return;
  using(GraphicsPath shape=new GraphicsPath()){
   shape.AddEllipse(F(x-radius),F(y-radius),F(2*radius),F(2*radius));
   using(PathGradientBrush b=new PathGradientBrush(shape)){
    b.CenterColor=Color.FromArgb(Math.Min(255,alpha),color);b.SurroundColors=new Color[]{Color.Transparent};
    b.FocusScales=new PointF(.01f,.01f);
    g.FillPath(b,shape);
   }
  }
 }
 static void lantern(Graphics g,double x,double y,double size,double angle,double visibility,double pulse){
  int alpha=(int)(visibility*248);if(alpha<1)return;
  var gs=g.Save();g.TranslateTransform(F(x),F(y));g.RotateTransform(F(angle));
  g.ScaleTransform(F(size),F(size));
  halo(g,0,.21,2.1,(int)(alpha*.35*pulse),Color.OrangeRed);
  using(GraphicsPath body=new GraphicsPath()){
   body.AddBezier(-.30f,.50f,-.36f,.19f,-.52f,-.36f,-.40f,-.53f);
   body.AddBezier(-.4f,-.53f,-.21f,-.63f,.22f,-.63f,.4f,-.53f);
   body.AddBezier(.40f,-.53f,.52f,-.33f,.36f,.19f,.30f,.50f);
   body.AddBezier(.3f,.50f,.18f,.59f,-.18f,.59f,-.30f,.50f);
   using(PathGradientBrush b=new PathGradientBrush(body)){
    b.CenterPoint=new PointF(-.04f,.36f);b.CenterColor=Color.FromArgb(alpha,255,251,158);
    b.SurroundColors=new Color[]{Color.FromArgb(alpha,252,65,22)};b.FocusScales=new PointF(.24f,.17f);
    g.FillPath(b,body);
   }
   using(Pen pen=new Pen(Color.FromArgb(alpha/3,147,35,3),.025f)){
    g.DrawBezier(pen,.12f,.52f,.17f,.29f,.21f,-.37f,.17f,-.57f);
    g.DrawBezier(pen,-.22f,.5f,-.28f,.21f,-.36f,-.35f,-.26f,-.57f);
   }
   using(SolidBrush gold=new SolidBrush(Color.FromArgb(alpha,255,205,69)))g.FillEllipse(gold,-.305f,.451f,.61f,.112f);
   using(SolidBrush rim=new SolidBrush(Color.FromArgb(alpha,155,51,18)))g.FillEllipse(rim,-.24f,.48f,.48f,.069f);
   halo(g,0,.28,.68,(int)(alpha*.62*pulse),Color.Gold);
   halo(g,0,.42,.23,(int)(alpha*.90*pulse),Color.LightYellow);
  }
  g.Restore(gs);
 }
 static void sky(Graphics g,double t){
  double u=t/TAU;
  Random rand=new Random(2529);
  if(night){
   for(int i=0;i<100;i++){
    double x=rand.NextDouble()*1650,y=rand.NextDouble()*230;
    halo(g,x,y,1+rand.NextDouble()*1.7,(int)(80+69*C(t*(i%4+1)+x)),Color.LightYellow);
   }
   for(int i=0;i<38;i++){
    double z=145-i*3.48,life=Loop(rand.NextDouble()+u);
    double x=110+rand.NextDouble()*1180+life*115+14*S(t*2+i)+14*C(t+i);
    double sz=610/(z+5*life);
    double y=500-life*620+z*.16;
    if(i>=35)x=new double[]{223,745,958}[i-35]+130*life+12*S(t*2+i);
    lantern(g,x,y,sz,6*S(t*2+i)-7,Sat(life*6)*Sat((1-life)*7),1+.12*S(17*t+i));
   }
  }else{
   for(int i=0;i<9;i++){
    double life=Loop(u+.43),x=1660-life*1440+rand.NextDouble()*260,y=241-80*life+rand.NextDouble()*57+10*S(t*2+i*.3);
    double flap=S(t*(i%3+23)+i*1.37),span=6+rand.NextDouble()*11;
    int a=(int)(168*Sat(life*9)*Sat((1-life)*9));
    using(Pen p=new Pen(Color.FromArgb(a,28,50,71),F(span*.105))){
     for(int j=-1;j<=1;j+=2)g.DrawBezier(p,F(x),F(y),F(x+span*j*.29),F(y-span*(flap*.53+.25)),F(x+span*j*.61),F(y-span*(flap*.77+.14)),F(x+span*j),F(y-span*(flap*.54-.05)));
     g.DrawLine(p,F(x-span*.2),F(y-.8),F(x+span*.21),F(y+1));
    }
   }
  }
  for(int i=0;i<70;i++){
   double f=Loop(u+rand.NextDouble()),z=8+rand.NextDouble()*99;
   double size=228/z,seed=rand.NextDouble()*6.28;
   double x=rand.NextDouble()*2010-130-300*f+51*S(2*t+seed)+18*C(t*3+i);
   double y=-80+f*895+18*C(3*t+seed);
   double opacity=Sat(f*12)*Sat((1-f)*10);
   if(night){
    halo(g,x,650-y*.7,size*.7,(int)(180*opacity*(.55+.45*S(4*t+seed))),Color.Gold);continue;
   }
   var gs=g.Save();g.TranslateTransform(F(x),F(y));g.RotateTransform(F(42*S(t*3+seed)+720*f));g.ScaleTransform(F(size),F(size*(.13+.82*Math.Abs(C(t*3+i)))));
   using(GraphicsPath flower=new GraphicsPath()){
    flower.AddBezier(-.55f,0,-.32f,-.35f,.25f,-.51f,.54f,0);
    flower.AddBezier(.54f,0,.32f,.41f,-.04f,.46f,-.55f,0);
    using(LinearGradientBrush b=new LinearGradientBrush(new PointF(-.55f,0),new PointF(.54f,0),Color.FromArgb((int)(opacity*210),232,84,118),Color.FromArgb((int)(opacity*239),255,243,249)))g.FillPath(b,flower);
   }
   g.Restore(gs);
  }
 }
 static byte[] frame(int i){
  double t=TAU*i/N;
  byte[] data=new byte[plate.Length]; water(data,t);
  var pin=System.Runtime.InteropServices.GCHandle.Alloc(data,System.Runtime.InteropServices.GCHandleType.Pinned);
  using(Bitmap img=new Bitmap(W,H,W*3,PixelFormat.Format24bppRgb,pin.AddrOfPinnedObject()))
  using(Graphics g=Graphics.FromImage(img)){
   g.SmoothingMode=SmoothingMode.AntiAlias;sky(g,t);
  }
  pin.Free();return data;
 }
 static void Main(string[] args){
  for(int mode=0;mode<=1;mode++){
   night=mode==1;prepare();
   string output=night?"lanterns":"spring";
   var si=new ProcessStartInfo(args[0],"-hide_banner -loglevel error -y -f rawvideo -pixel_format bgr24 -video_size 1728x720 -framerate 24 -i pipe:0 -an -c:v libx264 -threads 5 -preset fast -crf 20 -pix_fmt yuv420p -movflags +faststart monica/dist/"+output+".mp4");
   si.UseShellExecute=false;si.RedirectStandardInput=true;si.CreateNoWindow=true;
   var proc=Process.Start(si);
   using(Stream stream=proc.StandardInput.BaseStream){
    for(int i=0;i<N;i+=6){
     var batch=new byte[6][];
     Parallel.For(0,6,j=>batch[j]=frame(i+j));
     foreach(var bytes in batch)stream.Write(bytes,0,bytes.Length);
     if(i%72==0)Console.WriteLine(output+" "+i);
    }
   }
   proc.WaitForExit();if(proc.ExitCode!=0)throw new Exception("encoder");
  }
 }
}
