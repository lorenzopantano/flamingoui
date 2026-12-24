import math,random
random.seed(11);d=[]
def blade(x,y,a,L,w,droop):
    # curved leaf blade: base at x,y, bends down toward the tip
    tx,ty=x+math.cos(a)*L,y+math.sin(a)*L+droop;mx,my=x+math.cos(a)*L*.55,y+math.sin(a)*L*.55
    nx,ny=-math.sin(a)*w,math.cos(a)*w
    d.append(f'M{x:.0f} {y:.0f}Q{mx+nx:.0f} {my+ny:.0f} {tx:.0f} {ty:.0f}Q{mx-nx:.0f} {my-ny:.0f} {x:.0f} {y:.0f}z')
def palm(x,y,s,h):
    d.append(f'M{x-5*s:.0f} {y+h}Q{x-3*s:.0f} {y+h/2:.0f} {x-4*s:.0f} {y}H{x+4*s:.0f}Q{x+4*s:.0f} {y+h/2:.0f} {x+7*s:.0f} {y+h}z')
    for k in range(12):
        a=math.radians(-205+k*(230/11)+random.uniform(-6,6));R=s*random.uniform(17,27)
        hx,hy=x+math.cos(a)*R,y+math.sin(a)*R
        nx,ny=-math.sin(a)*1.4*s,math.cos(a)*1.4*s
        d.append(f'M{x+nx:.0f} {y+ny:.0f}L{hx:.0f} {hy:.0f}L{x-nx:.0f} {y-ny:.0f}z')
        for j in range(13):
            o=-84+j*14;b=a+math.radians(o+random.uniform(-3,3));L=s*random.uniform(30,50)*(1-.3*abs(o)/84)
            blade(hx,hy,b,L,2.6*s,s*(6+15*abs(math.cos(b))))
    for k in range(34): blade(x,y-3*s,math.radians(-215+k*(250/33)),s*random.uniform(30,38),5*s,3*s)
    for k in range(9): blade(x+random.uniform(-3,3)*s,y+4*s,math.radians(55+k*9),s*random.uniform(26,40),3*s,4*s)
palm(250,125,1.3,275);palm(90,240,.85,160);palm(385,205,1.0,195)
open('themes/sunset/menu.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 400"><path fill="{menuShade}" d="'+''.join(d)+'"/></svg>')
