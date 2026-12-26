"""Build the five blank printable Justice Without Barriers workbooks. No personal data needed."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit

OUT = Path(__file__).resolve().parent / ('dist/workbooks' if (Path(__file__).resolve().parent/'dist').exists() else 'workbooks')
OUT.mkdir(parents=True, exist_ok=True)
GREEN='#17372d'; ACCENT='#17664c'; MUTED='#536761'; LINE='#c9d8ce'; LIGHT='#edf5ef'; CREAM='#fff5db'; DARK='#202d26'
W,H=letter; M=48; RIGHT=W-M; WIDTH=W-2*M
SOURCES={
 'general':[('New York Courts - representing yourself in NYC Civil Court','https://www.nycourts.gov/new-york-city-civil-court/representing-yourself-nyc-civil-court'),('Florida Courts Help - courtroom expectations','https://help.flcourts.gov/courtroom-rules')],
 'family':[('New York Courts - divorce basics','https://www.nycourts.gov/help/family-issues-divorce/divorce-basics'),('Florida Bar - divorce in Florida','https://www.floridabar.org/public/consumer/pamphlet010/')],
 'housing':[('New York Courts - answering outside NYC','https://www.nycourts.gov/help/homes-evictions/answering-case-outside-nyc'),('NYC Housing Court - answering a case','https://www.nycourts.gov/new-york-city-housing-court/answering-case-nyc-housing-court'),('Florida Bar - tenants and landlords','https://www.floridabar.org/public/consumer/tip014/')],
 'debt':[('New York Courts - answering a consumer debt case','https://www.nycourts.gov/help/problems-money/answering-consumer-debt-case'),('CFPB - responding to a debt lawsuit','https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-im-sued-by-a-debt-collector-or-creditor-en-334/'),('Florida Courts - small claims (if applicable)','https://www.flcourts.gov/Courts-System/florida-courts-help/other-resources/Small-Claims?r=seo%3Fr%3Dseo')],
 'small-claims':[('New York Courts - small claims','https://www.nycourts.gov/help/small-claims'),('Florida Courts - small claims','https://www.flcourts.gov/Courts-System/florida-courts-help/other-resources/Small-Claims?r=seo%3Fr%3Dseo')]
}
DATA={
'general':('Court hearing preparation','For a civil court appearance or consultation in Florida or New York.',
 'Confirm what kind of hearing is scheduled, whether it is remote or in person, and what the court expects. Clerks can explain procedure, not legal strategy.',
 ['Court notice, summons or petition','Prior court orders and filed papers','Proof of service or filing, if relevant','Relevant agreements, messages, receipts or photographs','List of witnesses or people with relevant knowledge','Accommodation/interpreter request confirmation, if needed'],
 ['What is the purpose of this hearing?','Which papers must be filed, served or brought to court?','What can I do if I need an interpreter, accommodation or cannot attend?']),
'family':('Family law preparation','For divorce, parenting, custody or child support issues.',
 'New York uses custody, visitation and maintenance terms; Florida often uses parental responsibility, time-sharing and alimony. Confirm the correct court and form requirements; never assume an existing order has changed.',
 ['Marriage or parentage records, if relevant','Prior parenting, support and/or divorce orders','Income, expense, debt and asset records','Existing written agreements or proposed schedules','Records of relevant payments and dates','Documents identified by the court or adviser'],
 ['Which of the issues are agreed or disputed?','What forms, financial disclosure or parenting requirements apply?','Does an existing order remain in effect? What is the process for requesting a change?']),
'housing':('Housing and eviction preparation','For rental, eviction, security deposit or repair issues.',
 'A landlord notice is different from a court summons. Florida eviction cases may involve court-registry rent requirements; NYC and courts outside NYC have different procedures. Seek legal help promptly.',
 ['Lease, amendments and rental payment records','Landlord or tenant notices and envelopes','Summons, petition, complaint and court orders','Move-in/move-out condition records and photographs','Repair requests, replies and relevant messages','Security deposit records, deductions and receipts'],
 ['What type of notice or court case is this?','How and when do I respond, and does any rent-registry requirement apply?','What records are relevant, and where can I get urgent legal help?']),
'debt':('Consumer debt lawsuit preparation','For a collection notice, summons, judgment or debt-related hearing.',
 'A letter to a debt collector does not replace answering a court action. Confirm the exact response requirement with the court and get legal help promptly if a summons or judgment arrives.',
 ['Collection communications and envelopes','Summons, complaint, hearing notices and orders','Statements, agreements and account records','Payment receipts, disputes and correspondence','Information identifying the claimant and alleged debt','Relevant notices of judgment or collection actions'],
 ['Who is claiming the money and what documents support the claim?','What response, appearance and service rules apply to this case?','What defenses, exemptions or judgment-review options should I ask about?']),
'small-claims':('Small claims preparation','For an eligible money dispute in Florida or New York.',
 'Court limits, filing rules, service and fees differ by location. Confirm whether your claim belongs in small claims and what the local clerk requires; a judgment is not the same as payment.',
 ['Contracts, purchase records and receipts','Proof of payment, claimed loss or repair estimates','Relevant written communications and photographs','Statement of claim, answer and hearing notice','Service or filing records, if relevant','Witness names and what they may know'],
 ['Which court is appropriate and what current claim limit applies?','What are the filing, notice and hearing requirements?','What happens after a decision and how is a money judgment enforced?'])
}
def color(x):return HexColor(x)
def text(c,x,y,t,size=11,weight='Helvetica',ink=DARK):
    c.setFillColor(color(ink));c.setFont(weight,size);c.drawString(x,y,t)
def lines(c,t,x,y,width=WIDTH,size=11,leading=15,ink=DARK,weight='Helvetica'):
    for line in simpleSplit(t,weight,size,width):
        text(c,x,y,line,size,weight,ink);y-=leading
    return y
def rule(c,y):c.setStrokeColor(color(LINE));c.setLineWidth(.7);c.line(M,y,RIGHT,y)
def head(c,topic,page,title):
    c.setFillColor(color(GREEN));c.rect(0,H-85,W,85,fill=1,stroke=0)
    text(c,M,H-30,'JUSTICE WITHOUT BARRIERS  /  '+topic.upper(),10,'Helvetica-Bold','#c5e8d0')
    text(c,M,H-59,title,23,'Helvetica-Bold','#ffffff')
    text(c,M,32,'Private worksheet - do not upload or post. General information only.',9,'Helvetica',MUTED)
    c.setFillColor(color(MUTED));c.setFont('Helvetica-Bold',9);c.drawRightString(RIGHT,32,f'{page} / 3')
    return H-112
def section(c,y,title):
    text(c,M,y,title,14,'Helvetica-Bold',GREEN);return y-21
def field(c,y,label,height=35):
    text(c,M,y,label,10,'Helvetica-Bold',DARK);rule(c,y-20);return y-height
def writing(c,y,n=3):
    for _ in range(n):rule(c,y);y-=22
    return y
def tick(c,y,label):
    c.setStrokeColor(color(ACCENT));c.rect(M,y-3,11,11,stroke=1,fill=0)
    return lines(c,label,M+20,y,WIDTH-20,11,15)-8
def caution(c,y,msg):
    ll=simpleSplit(msg,'Helvetica',11,WIDTH-26);h=20+15*len(ll)
    c.setFillColor(color(CREAM));c.roundRect(M,y-h+7,WIDTH,h,7,fill=1,stroke=0)
    lines(c,msg,M+13,y-9,WIDTH-26,11,15);return y-h-10
def link(c,y,title,url):
    # Label + exact URL; split long URLs visually without adding spaces in the link.
    text(c,M,y,title,10,'Helvetica-Bold',ACCENT)
    c.linkURL(url,(M,y-2,RIGHT,y+12),relative=0)
    pieces=[url[i:i+83] for i in range(0,len(url),83)]
    for piece in pieces:
        y-=12;text(c,M,y,piece,8,'Helvetica',MUTED)
    return y-15
for key,(topic,desc,warning,docs,questions) in DATA.items():
    c=canvas.Canvas(str(OUT/f'{key}-preparation-workbook.pdf'),pagesize=letter,pageCompression=1,invariant=1)
    c.setTitle(f'Justice Without Barriers | {topic}');c.setAuthor('Justice Without Barriers')
    y=head(c,topic,1,'Plan your next step')
    y=lines(c,desc,M,y,WIDTH,12,17,MUTED)-10
    y=caution(c,y,'This is a private organizer, not a court form or legal advice. '+warning)
    y=section(c,y,'Case and court details (for your own use)')
    y=field(c,y,'State, county and court name')
    y=field(c,y,'Case or index number (if available)')
    y=field(c,y,'Case type / document received')
    y=field(c,y,'Hearing date, location or remote instructions')
    y=field(c,y,'Response deadline shown on papers')
    y=field(c,y,'Confirmed deadline / source / date checked')
    y=section(c,y-5,'What do I need help understanding?')
    y=writing(c,y-7,7)
    assert y>52,(key,1,y)
    c.showPage()
    y=head(c,topic,2,'Organize your records')
    y=lines(c,'Gather only records relevant to your matter. Keep originals secure. Ask the court about filing, serving, copies and what evidence may be accepted.',M,y,WIDTH,11,15,MUTED)-12
    y=section(c,y,'Documents to locate, if relevant')
    for d in docs:y=tick(c,y,d)
    y=section(c,y-6,'Timeline of relevant events')
    text(c,M,y,'Date',10,'Helvetica-Bold',MUTED);text(c,M+115,y,'Event or document / where to find it',10,'Helvetica-Bold',MUTED)
    y-=17;c.setStrokeColor(color(LINE))
    for _ in range(6):
        c.line(M,y,RIGHT,y);c.line(M+103,y,M+103,y-25);y-=25
    c.line(M,y,RIGHT,y)
    y=section(c,y-22,'Missing documents or information to confirm')
    y=writing(c,y-6,6)
    assert y>52,(key,2,y)
    c.showPage()
    y=head(c,topic,3,'Prepare questions and follow-up')
    y=section(c,y,'Questions to ask a lawyer, court clerk or adviser')
    for q in questions:
        y=lines(c,q,M,y,WIDTH,11,15)-6;y=writing(c,y,2)-4
    y=section(c,y,'Before the hearing or consultation')
    for q in ['Confirm the date, time, place or remote joining instructions.','Ask the court about filing, evidence, service and accessibility requirements.','Keep copies of papers and a short factual timeline ready.']:y=tick(c,y,q)
    y=section(c,y-4,'After the hearing: next step / date / source')
    y=writing(c,y-4,3)
    y=section(c,y,'Official and trusted guidance')
    for title,url in SOURCES[key]:y=link(c,y,title,url)
    y=lines(c,'Visit justicewithoutbarriers.com for additional state-specific guides. Sources reviewed Dec 26, 2026. Verify current requirements.',M,y-5,WIDTH,9,12,MUTED)
    assert y>48,(key,3,y)
    c.showPage();c.save()
