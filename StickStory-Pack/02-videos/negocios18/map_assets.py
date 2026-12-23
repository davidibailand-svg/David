import zipfile,glob,os,json,subprocess
from concurrent.futures import ThreadPoolExecutor
Z=glob.glob('/mnt/user-data/uploads/36614b65*/*.zip')[0]; PUB='/home/user/stickstory/StickStory-Pack/00-setup/engine/public/neg18/'
M={3:'Chicken_container_sl',4:'Accountants_work',5:'Shoppers_enter_store',6:'Man_taps_cont',7:'Shop_lights',8:'Traders_mov',9:'Man_raises',10:'People_walking_on_city',11:'Hand_sketching',12:'River_barge',13:'Man_walks_around',14:'Man_lifting_keys',15:'Truck_rolls',16:'Man_opening_window',17:'Food_truck_near_corp',
18:'Customers_waiting_at',19:'Cash_drawer',20:'Man_counting_money',21:'Professionals_sh',22:'Lit_office',23:'Investors_ch',24:'Stack_of_inv',25:'Empty_office',26:'Man_bragging',27:'Assembling_taco',28:'Man_calculating',29:'Supermarket_with',30:'Developer_conn',31:'Two_shop_owners',32:'Man_reviewing_bills',33:'Person_chopping',34:'Man_leaning_on_food',35:'Crowd_lined',36:'Passengers_board',37:'Guest_checking',38:'Passenger_jet',39:'Man_smiling_at_cal',40:'Man_sitting_on_step',41:'Office_workers',42:'Calendar_with',43:'Mechanic_insp',44:'Man_staring_at_ATM',45:'Computers_in',46:'Robots_and',47:'Shopper_buying',48:'Customer_paying',49:'Coins_floating',50:'Elderly_man_leaning',51:'Owner_staring',52:'Stressed_par',53:'Bills_arr',54:'Elderly_man_breath',55:'Hand_passing',56:'Man_serving_reg',57:'Construction_worker_rec',58:'Man_scrolling',59:'Customer_approach',60:'Employee_scanning',61:'Shoppers_entering_w',62:'Couple_ren',63:'Rotisserie_chickens',64:'Shopper_holding',65:'Shopper_pushing',66:'Razor_h',67:'Printer,',68:'Person_pouring',69:'Customers_ordering',70:'Magnet_p',71:'Rival_t',72:'Medieval',73:'Two_kids',74:'Mechanics_serv',75:'Mechanics_pass',76:'Aerial_view',77:'Businessman_p',78:'Franchise_owner',79:'Truck_parked_at_brew',80:'James_chat',81:'Grinding',82:'Elderly_man_pointing',83:'Man_contemp',84:'Lever_l',85:'Man_tasting',86:'Recipe_b',87:'Employee_foll',88:'Restaurant_dots',89:'Buyer_sh',90:'Man_scratching',91:'Balance_sc',92:'Analysts',93:'Man_cooking',94:'Managers_s',95:'Elderly_man_looking',96:'Business_owner_ans',97:'Older_man_h',98:'Elderly_man_sitting',99:'Notebook_on',100:'Construction_worker_wav',101:'Truck_glow',102:'Family_reach',103:'Shopper_reach',104:'Clerk_s',105:'Person_counting',106:'Elderly_man_wav'}
z=zipfile.ZipFile(Z); names=[os.path.basename(n) for n in z.namelist()]; used=set()
for k,p in M.items():
    h=[n for n in names if n.startswith(p)]
    if len(h)!=1: print('PROBLEM',k,p,h); continue
    e=h[0].rsplit('.',1)[1]; used.add(h[0]); open(f'{PUB}{k}.{e}','wb').write(z.read([x for x in z.namelist() if os.path.basename(x)==h[0]][0]))
print('unused',[n for n in names if n not in used]); 
def pr(f): return f, subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,duration','-of','csv=p=0',f]).decode().split()
for f,o in ThreadPoolExecutor(4).map(pr,sorted(glob.glob(PUB+'*.mp4'))): print(os.path.basename(f),o)
from PIL import Image,ImageDraw
print({Image.open(f).size for f in glob.glob(PUB+'*.jpg')})
O='/tmp/claude-0/-home-user/57f7ead9-6778-5921-b310-67281666be11/scratchpad/n18/'
ks=[k for k in sorted(M) if os.path.exists(f'{PUB}{k}.jpg')]
for p in range(0,len(ks),48):
    g=ks[p:p+48]; S=Image.new('RGB',(320*6,180*8))
    for i,k in enumerate(g):
        im=Image.open(f'{PUB}{k}.jpg'); im.draft('RGB',(640,360)); im=im.convert('RGB').resize((320,180)); d=ImageDraw.Draw(im); d.rectangle((0,0,34,16),fill='black'); d.text((4,2),str(k),fill='yellow'); S.paste(im,(i%6*320,i//6*180))
    S.save(f'{O}map{p//48}.jpg',quality=85)
