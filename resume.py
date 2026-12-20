"""Rebuild the downloadable portfolio résumé with ReportLab and Inter."""
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics as m
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from pathlib import Path
import os
f=Path(os.getenv('INTER_DIR','/usr/share/fonts/truetype/artifacts/inter'))
for name,style in [('R','400Regular'),('B','700Bold')]:
    m.registerFont(TTFont(name,str(f/('Inter_'+style+'.ttf'))))
W,H=A4
c=Canvas('assets/Madhuchandra-Resume.pdf',pagesize=A4)
c.setAuthor('B. M. Madhuchandra')
c.setTitle('B. M. Madhuchandra | AI Automation Associate')
navy='#161B25'
blue='#214AC4'
ink='#354157'
x=37
w=W-x*2
def label(y,t,size=10,font='R',col=ink,left=x,url=None):
    c.setFont(font,size)
    c.setFillColor(col)
    c.drawString(left,H-y,t)
    right=left+m.stringWidth(t,font,size)
    assert right<=W-x+1,(right,t)
    if url: c.linkURL(url,(left,H-y-2,right,H-y+size),relative=0,thickness=0)
    return right
label(54,'B. M. Madhuchandra',25,'B',navy)
label(76,'SaaS Development   /   AI Automation',12,'B',blue)
position=label(98,'Bengaluru, India',9.4)+16
for title,url in [('bmmadhuchandra@gmail.com','mailto:bmmadhuchandra@gmail.com'),('LinkedIn','https://www.linkedin.com/in/bmmadhuchandra/'),('GitHub','https://github.com/BMMrvce'),('Portfolio','https://www.bmmadhuchandra.dev/')]:
    position=label(98,title,9.4,'R',blue,position,url)+16
y=103
def heading(text):
    global y
    y+=26
    label(y,text.upper(),10.6,'B',blue)
    c.setStrokeColor('#c9cfda')
    c.setLineWidth(.6)
    c.line(x,H-y-7,W-x,H-y-7)
    y+=11
def title(text,date):
    global y
    y+=19
    end=label(y,text,11.2,'B',navy)
    start=W-x-m.stringWidth(date,'R',9.3)
    assert end<start-8,(text,date)
    label(y,date,9.3,left=start)
    y+=3.6
def para(text,bullet=False):
    global y
    y+=3.6
    for i,line in enumerate(simpleSplit(text,'R',10.1,w-12*bullet)):
        y+=15.35
        if bullet and i==0:label(y,'•',10,'B',blue)
        label(y,line,10.1,left=x+12*bullet)
heading('Experience')
title('AI Automation Associate · CFOVerse Consulting LLP','Current role')
for s in [
 'Serve as a client-facing lead developer for SaaS applications, from technical discovery and prototyping to implementation and release.',
 'Develop user interfaces, application logic and API integrations. Review working versions with users and refine the software after launch.',
 'Translate business requirements into technical specifications. Configure Zoho Books and Zoho Inventory and write Deluge functions to automate repetitive work.',
 'Prepare master data and opening balances for migration, reconcile records, investigate discrepancies and coordinate corrections.',
 'Evaluate AI-assisted summarisation. Coordinate testing, training, documentation and handover.']:para(s,True)
title('Founder & Developer · Tantravruksha Technologies','Nov 2025 – Present')
para('Run an independent web development venture. Delivered responsive websites for 7Colorbow Resort and Shine Lavish Retreat, including booking enquiries, staff tools and transactional email.')
title('IoT Intern · Cisco Centre of Excellence, R.V. College of Engineering','Sep – Oct 2025')
para('Tested industrial IoT data pipelines, validated integrations, documented results and communicated findings to technical and business stakeholders.')
heading('Selected projects')
title('HydroGuard · Device maintenance','Industrial IoT')
para('Built a water dispenser maintenance system for National Process Automation. Linked device records to service history and ticket assignment, with role-based views for administrators and technicians.')
title('PatchNova · Patch management','Software project')
para('Built a dashboard for reviewing security findings and prioritising software updates. Connected the review workflow to reporting and analysis views.')
title('Aayama · Productivity workspace','Personal concept in progress')
para('Designing a workspace that connects meetings, calendars, delegated tasks, progress tracking and daily reports. Each task keeps its owner, deadline and status across views.')
heading('Skills')
para('React, TypeScript, Node.js, REST APIs, PostgreSQL, Docker, Zoho Books, Zoho Inventory, Deluge, workflow design, reconciliation, testing and documentation.')
heading('Education')
para('Master of Computer Applications  ·  R.V. College of Engineering, Bengaluru')
para('Bachelors of Computer Applications  ·  Bangalore Institute of Management Studies')
print('End',y,'space',H-y)
assert y<=H-22
c.showPage()
c.save()
