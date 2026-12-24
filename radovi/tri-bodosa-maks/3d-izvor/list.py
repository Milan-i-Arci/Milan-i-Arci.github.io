import sys
from PIL import Image
w,ks,kol,sir=sys.argv[1],sys.argv[2].split(','),int(sys.argv[3]),int(sys.argv[4])
I=[Image.open(f'/tmp/w/t/p{w}-{k}.jpg') for k in ks];h=int(I[0].height*sir/I[0].width);r=-(-len(I)//kol)
c=Image.new('RGB',(kol*(sir+8),r*(h+8)))
for i,a in enumerate(I):c.paste(a.resize((sir,h),3),((i%kol)*(sir+8),(i//kol)*(h+8)))
c.save('/tmp/w/t/x.jpg',quality=86)
