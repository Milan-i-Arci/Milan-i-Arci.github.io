from PIL import Image
import sys
c=Image.new('RGB',(1810,1130))
c.paste(Image.open('/tmp/w/t/s-1200-0.jpg').crop((480,300,1160,700)).resize((900,529),3),(0,0));c.paste(Image.open('/tmp/w/t/s-1200-0.jpg').resize((900,562)),(0,570))
c.paste(Image.open('/tmp/w/t/s-1200-.45.jpg').resize((900,562)),(910,0));c.paste(Image.open('/tmp/w/t/s-1200-.97.jpg').resize((900,562)),(910,570));c.save('/tmp/w/t/x.jpg',quality=88)
