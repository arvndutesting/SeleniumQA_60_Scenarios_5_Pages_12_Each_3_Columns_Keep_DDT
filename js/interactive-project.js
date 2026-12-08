
(()=>{'use strict';
const kind=window.SQA_PROJECT, KEY='seleniumqa_interactive_'+kind+'_v2';
const VIEW_KEY=KEY+'_current_view';
const catalog=[["Classic Cotton Crew T-Shirt","T-Shirts",599,24,"photo-1521572163474-6864f9cf17ab"],["Oversized Graphic T-Shirt","T-Shirts",799,18,"photo-1503342217505-b0a15ec3261c"],["Premium White T-Shirt","T-Shirts",649,30,"photo-1562157873-818bc0726f68"],["Relaxed Fit Black Tee","T-Shirts",699,22,"photo-1527719327859-c6ce80353573"],["Striped Casual T-Shirt","T-Shirts",749,15,"photo-1618354691373-d851c5c3a990"],["Polo T-Shirt","T-Shirts",899,19,"photo-1523398002811-999ca8dec234"],["Oxford Formal Shirt","Shirts",1299,14,"photo-1596755094514-f87e34085b2c"],["Linen Casual Shirt","Shirts",1499,12,"photo-1603252109303-2751441dd157"],["Checked Cotton Shirt","Shirts",1199,17,"photo-1602810318383-e386cc2a3ccf"],["Denim Shirt","Shirts",1599,9,"photo-1589310243389-96a5483213a8"],["Printed Resort Shirt","Shirts",1399,11,"photo-1607345366928-199ea26cfe3e"],["Slim Fit Office Shirt","Shirts",1699,8,"photo-1603252110481-7ba873bf42ab"],["Slim Fit Blue Jeans","Jeans",1899,20,"photo-1542272604-787c3835535d"],["Straight Fit Denim","Jeans",1999,16,"photo-1541099649105-f69ad21f3246"],["Black Stretch Jeans","Jeans",1799,14,"photo-1511196044526-5cb3bcb7071b"],["Relaxed Fit Jeans","Jeans",2099,10,"photo-1475178626620-a4d074967452"],["High Rise Denim","Jeans",2199,12,"photo-1548883354-94bcfe321cbb"],["Floral Midi Dress","Dresses",2299,13,"photo-1595777457583-95e059d581b8"],["Everyday Shirt Dress","Dresses",1999,10,"photo-1591369822096-ffd140ec948f"],["Evening Maxi Dress","Dresses",3299,7,"photo-1566174053879-31528523f8ae"],["Summer Sundress","Dresses",1799,18,"photo-1496747611176-843222e1e57c"],["Elegant Wrap Dress","Dresses",2699,8,"photo-1585487000160-6ebcfceb0d03"],["Everyday Running Shoes","Shoes",2499,21,"photo-1542291026-7eec264c27ff"],["White Street Sneakers","Shoes",2799,16,"photo-1483985988355-763728e1935b"],["Classic Leather Loafers","Shoes",3199,9,"photo-1533867617858-e7b97e060509"],["Trail Walking Shoes","Shoes",2899,12,"photo-1552346154-21d32810aba3"],["Casual Canvas Shoes","Shoes",1599,19,"photo-1525966222134-fcfa99b8ae77"],["Minimal Sandals","Shoes",999,25,"photo-1603487742131-4160ec999306"],["Classic Black Sunglasses","Sunglasses",1199,22,"photo-1511499767150-a48a237f0083"],["Aviator Sunglasses","Sunglasses",1499,17,"photo-1517841905240-472988babdf9"],["Round Frame Sunglasses","Sunglasses",999,14,"photo-1473496169904-658ba7c44d8a"],["Polarized Sport Shades","Sunglasses",1899,11,"photo-1511707171634-5f897ff02aa9"],["Tortoise Shell Frames","Sunglasses",1399,13,"photo-1508234927040-7a3f2e6a3a5b"],["Minimal Analog Watch","Watches",2999,12,"photo-1523275335684-37898b6baf30"],["Rose Gold Wrist Watch","Watches",3499,8,"photo-1524592094714-0f0654e20314"],["Sport Digital Watch","Watches",2199,15,"photo-1507955987999-df4864ee80d4"],["Leather Strap Watch","Watches",3999,7,"photo-1434056886845-dac89ffe9b56"],["Classic Silver Watch","Watches",2799,10,"photo-1547996160-81dfa63595aa"],["Everyday Tote Bag","Bags",1299,20,"photo-1548036328-c9fa89d128fa"],["Travel Backpack","Bags",2299,14,"photo-1553062407-98eeb64c6a62"],["Structured Handbag","Bags",2599,9,"photo-1584917865442-de89df76afd3"],["Compact Sling Bag","Bags",999,17,"photo-1590874103328-eac38a683ce7"],["Laptop Work Bag","Bags",1899,12,"photo-1491637639811-60e2756cc1c7"],["Wireless Headphones","Electronics",2499,12,"photo-1505740420928-5e560c06d30e"],["Smart Watch Pro","Electronics",5999,8,"photo-1526170375885-4d8ecf77b99f"],["Bluetooth Speaker","Electronics",1799,16,"photo-1608043152269-423dbba4e7e1"],["Mechanical Keyboard","Electronics",3299,7,"photo-1587829741301-dc798b83add3"],["Wireless Mouse","Electronics",899,24,"photo-1527814050087-3793815479db"],["USB-C Hub","Electronics",1499,18,"photo-1625842268584-8f3296236761"],["Portable SSD 1TB","Electronics",6999,6,"photo-1597872200969-2b65d56bd16b"],["Webcam Full HD","Electronics",2199,10,"photo-1595225476474-87563907a212"],["Ceramic Coffee Mug Set","Home & Kitchen",799,28,"photo-1515886657613-9f3515b0c78f"],["Pour Over Coffee Maker","Home & Kitchen",1899,9,"photo-1495474472287-4d71bcdd2085"],["Modern Table Lamp","Home & Kitchen",1499,14,"photo-1507473885765-e6ed057f782c"],["Cotton Bedsheet Set","Home & Kitchen",1799,16,"photo-1631049307264-da0ec9d70304"],["Insulated Water Bottle","Home & Kitchen",699,30,"photo-1602143407151-7111542de6e8"],["Minimal Wall Clock","Home & Kitchen",1199,11,"photo-1563861826100-9cb868fdbe1c"],["Daily Face Moisturizer","Beauty",599,25,"photo-1608248543803-ba4f8c70ae0b"],["Vitamin C Face Serum","Beauty",899,18,"photo-1601049541289-9b1b7bbbfe19"],["Gentle Face Cleanser","Beauty",499,22,"photo-1556229010-6c3f2c9ca5f8"],["Body Care Gift Set","Beauty",1299,13,"photo-1608571423902-eed4a5ad8108"],["Matte Lip Color","Beauty",699,20,"photo-1586495777744-4413f21062fa"],["Yoga Exercise Mat","Sports",1199,19,"photo-1592432678016-e910b452f9a2"],["Adjustable Dumbbell","Sports",3499,8,"photo-1583454110551-21f2fa2afe61"],["Football Training Ball","Sports",999,16,"photo-1614632537423-1e6c2e7e0c9b"],["Insulated Gym Shaker","Sports",499,27,"photo-1529139574466-a303027c1d8b"],["Resistance Bands Set","Sports",699,21,"photo-1598289431512-b97b0917affc"],["The Art of Testing","Books",499,15,"photo-1544947950-fa07a98d237f"],["Modern Web Design Guide","Books",799,12,"photo-1543002588-bfa74002ed7e"],["The Automation Handbook","Books",649,18,"photo-1512820790803-83ca734da794"],["Creative Thinking Journal","Books",399,24,"photo-1541961017774-22349e4a1262"],["Business Strategy Basics","Books",599,10,"photo-1519682337058-a94d519337bc"],["Leather Wallet","Accessories",899,20,"photo-1512412046876-f386342eddb3"],["Classic Metal Belt","Accessories",699,17,"photo-1624222247344-550fb8d4e6a1"],["Stainless Steel Bottle","Accessories",799,23,"photo-1600185365483-26d7a4cc7519"],["Everyday Cap","Accessories",499,26,"photo-1521369909029-2afed882baee"],["Minimal Pendant Necklace","Accessories",1199,12,"photo-1539109136881-3be0616acf4b"],["Travel Organizer Pouch","Accessories",599,18,"photo-1523381210434-271e8be1f52b"],["Classic Card Holder","Accessories",549,14,"photo-1627123424574-724758594e93"],["Daily Essential 80","Accessories",1489,17,"photo-1509631179647-0177331693ae"]];
const seed=()=>kind==='banking'?{user:{name:'Taylor Morgan',email:'taylor.morgan@example.test',password:'DemoBank@123',logged:true},account:{number:'4100 7821 5632',type:'Everyday Savings',ifsc:'SQDE0001042',branch:'Central Demo Branch',balance:125000,status:'Active'},transactions:[{id:'SQB100001',type:'Opening Balance',amount:125000,date:new Date().toISOString(),note:'Demo opening balance'}],beneficiaries:[],bills:[],cheques:[],profile:{mobile:'9000001234',address:'24 Garden Avenue, Demo City',kyc:'Verified'}}:kind==='ecommerce'?{user:null,products:catalog.map(x=>[...x]),cart:[],wishlist:[],addresses:[],coupon:0,orders:[],reviews:[]}:{};
let db;try{db=JSON.parse(localStorage.getItem(KEY))||seed()}catch{db=seed()};
const save=()=>localStorage.setItem(KEY,JSON.stringify(db));
const $=s=>document.querySelector(s),content=$('#appContent'),toast=$('#toast');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
function say(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200)}
function field(label,name,type='text',opts=''){return `<div class="ip-field"><label>${label}</label>${type==='select'?`<select name="${name}">${opts}</select>`:`<input name="${name}" type="${type}" ${opts} required>`}</div>`}
function form(title,fields,button='Save',action='save'){return `<form class="ip-form" data-action="${action}"><h3>${title}</h3><div class="ip-fields">${fields}</div><div class="ip-form-actions"><button class="ip-btn" type="submit">${button}</button><button class="ip-btn secondary" type="reset">Clear</button></div></form>`}
function table(headers,rows){return `<div class="ip-tablewrap"><table class="ip-table"><thead><tr>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.join(''):`<tr><td colspan="${headers.length}">No records yet. Add a demo record to begin.</td></tr>`}</tbody></table></div>`}
function stat(label,value,sub='Live demo data'){return `<div class="ip-stat"><small>${label}</small><b>${value}</b><em>${sub}</em></div>`}
function panel(title,body){return `<section class="ip-panel"><h3>${title}</h3>${body}</section>`}

function ensureBankNavigation(){
  const nav=$('.ip-nav');
  if(kind!=='banking'||!nav)return;

  const signOut=nav.querySelector('[data-view="logout"]');
  const addButton=(view,label,authState)=>{
    if(nav.querySelector(`[data-view="${view}"]`))return;
    const button=document.createElement('button');
    button.type='button';
    button.dataset.view=view;
    if(authState)button.dataset.bankAuth=authState;
    button.textContent=label;
    button.addEventListener('click',()=>render(view));
    nav.insertBefore(button,signOut);
  };

  addButton('open-account','Open account');
  addButton('login','Sign in','guest');
  nav.querySelectorAll('button[data-view]').forEach(button=>{
    if(!['open-account','login','logout'].includes(button.dataset.view)){
      button.dataset.bankAuth='protected';
    }
  });
  if(signOut)signOut.dataset.bankAuth='logout';
}

function render(view='dashboard'){
  if(kind==='ecommerce')localStorage.setItem(VIEW_KEY,view);
  ensureBankNavigation();
  window.currentSqaView=view;
  document.querySelectorAll('.ip-nav button').forEach(btn=>btn.classList.toggle('active',btn.dataset.view===view));
  document.querySelectorAll('.store-nav [data-view]').forEach(btn=>{
    const active=btn.dataset.view===view;
    btn.classList.toggle('active',active);
    if(active)btn.setAttribute('aria-current','page');
    else btn.removeAttribute('aria-current');
  });
  const cartCount=db.cart?.reduce((n,x)=>n+x.qty,0)||0;
  const wishCount=db.wishlist?.length||0;
  const cartBadge=$('#storeCartCount'),wishBadge=$('#storeWishCount');
  if(cartBadge)cartBadge.textContent=cartCount;
  if(wishBadge)wishBadge.textContent=wishCount;
  $('#viewTitle').textContent=view.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
  $('#userBadge').textContent=kind==='banking'?(db.user?.logged?'SIGNED IN':'GUEST'):kind==='ecommerce'?(db.user?'SIGNED IN':'GUEST'):(db.user?.name||'GUEST');
  $('#viewHint').textContent=kind==='ecommerce'?'Shopper data is loaded from your Supabase account.':'Perform actions in this demo application. Changes are saved in this browser.';
  let h='';
  if(kind==='banking')h=bankView(view);
  else h=shopView(view);
  content.innerHTML=h;
  if(kind==='ecommerce'){
    const signedIn=!!db.user;
    document.querySelectorAll('.store-nav [data-view="login"], .store-nav [data-view="register"]').forEach(btn=>{
      btn.hidden=signedIn;
      btn.style.setProperty('display',signedIn?'none':'');
    });
    document.querySelectorAll('.store-nav [data-view="logout"]').forEach(btn=>{
      btn.hidden=!signedIn;
      btn.style.setProperty('display',signedIn?'':'none');
    });
  }else if(kind==='banking'){
    const signedIn=!!db.user?.logged;
    document.querySelectorAll('.ip-nav [data-bank-auth="protected"]').forEach(btn=>{
      btn.hidden=!signedIn;
    });
    document.querySelectorAll('.ip-nav [data-bank-auth="guest"]').forEach(btn=>{
      btn.hidden=signedIn;
    });
    document.querySelectorAll('.ip-nav [data-bank-auth="logout"]').forEach(btn=>{
      btn.hidden=!signedIn;
    });
  }
}

function bankView(v){let tx=db.transactions||[],bal=db.account.balance; if(v==='dashboard'){const recent=tx.slice().reverse().slice(0,5).map(t=>`<tr><td>${esc(t.id)}</td><td>${esc(t.type)}</td><td>${money(t.amount)}</td><td>${new Date(t.date).toLocaleDateString()}</td></tr>`);return `<section class="bank-welcome"><div><span>EVERYDAY BANKING · DEMO SECURE</span><h2>Good day, ${esc(db.user.name.split(' ')[0])}</h2><p>Your money, your plans. Manage your demo account with confidence.</p><div class="bank-welcome-actions"><button class="ip-btn" data-view="deposit">＋ Add money</button><button class="ip-btn secondary" data-view="transfer">Transfer funds</button></div></div><div class="bank-balance"><small>AVAILABLE BALANCE</small><strong>${money(bal)}</strong><span>${esc(db.account.type)} · •••• ${db.account.number.slice(-4)}</span></div></section><div class="bank-section-title"><div><small>YOUR BANKING</small><h3>What would you like to do?</h3></div><span>All transactions are simulated</span></div><div class="bank-services"><button data-view="deposit"><b>＋</b><strong>Deposit</strong><small>Add dummy funds</small></button><button data-view="withdraw"><b>↗</b><strong>Withdraw</strong><small>Cash withdrawal</small></button><button data-view="transfer"><b>⇄</b><strong>Transfer</strong><small>Send money</small></button><button data-view="pay-bills"><b>▤</b><strong>Pay bills</strong><small>Utilities & mobile</small></button><button data-view="beneficiaries"><b>＋</b><strong>Beneficiaries</strong><small>Manage payees</small></button><button data-view="statements"><b>▣</b><strong>Statements</strong><small>View activity</small></button></div><div class="bank-lower">${panel('Recent account activity',table(['Reference','Transaction','Amount','Date'],recent))}${panel('Account snapshot',`<div class="bank-account-meta"><span>Account holder<strong>${esc(db.user.name)}</strong></span><span>Account number<strong>${esc(db.account.number)}</strong></span><span>Routing / IFSC<strong>${esc(db.account.ifsc)}</strong></span><span>Branch<strong>${esc(db.account.branch)}</strong></span></div>`)}</div>`;}
if(v==='open-account'&&db.accountOpened)return `<section class="ip-panel"><h3>Demo account already open</h3><p>Your demo account is already active. View its balance and account number under My accounts.</p><button class="ip-btn" data-view="accounts">View my account</button></section>`;
if(v==='open-account')return `<p class="bank-auth-help">Create a fictional account for practice. No real account or funds are created.</p>${form('Open a demo bank account',field('Full name','name')+field('Email','email','email')+field('Mobile number','mobile','tel','pattern="[0-9]{10}"')+field('Password','password','password')+field('Account type','type','select','<option>Savings</option><option>Current</option>')+field('Address','address')+field('Initial deposit (₹)','initial','number','min="0" value="1000"'),'Create Account','open-account')}`;

if(v==='login')return `${form('Customer login',field('Email','email','email',`value="${esc(db.user?.email||'')}"`)+field('Password','password','password'),'Login','login')}<div class="bank-auth-switch">New customer? <button class="ip-btn secondary" type="button" data-view="open-account">Open a demo account</button></div>`;
if(v==='accounts')return `${panel('Account details',`<div class="ip-grid">${stat('Account number',db.account.number)}${stat('IFSC code',db.account.ifsc)}${stat('Branch',db.account.branch)}</div><p>Account holder: <b>${esc(db.user.name)}</b> · Status: <span class="ip-pill">${db.account.status}</span></p>`)}${panel('Account activity',table(['Type','Amount','Reference'],tx.map(t=>`<tr><td>${esc(t.type)}</td><td>${money(t.amount)}</td><td>${esc(t.id)}</td></tr>`)))}`;
if(v==='deposit'||v==='withdraw')return form(v==='deposit'?'Deposit dummy money':'Withdraw dummy money',field('Amount (₹)','amount','number','min="1" step="0.01"')+field('Description','note')+`<div class="ip-field"><label>Current available balance</label><input disabled value="${money(bal)}"></div>`,'Confirm '+(v==='deposit'?'Deposit':'Withdrawal'),v);

if(v==='transfer')return form('Transfer funds (simulated)',field('Beneficiary / account number','to')+field('IFSC (optional)','ifsc')+field('Amount (₹)','amount','number','min="1" step="0.01"')+field('Remarks','note'),'Confirm Transfer','transfer');
if(v==='beneficiaries')return `${form('Add beneficiary',field('Beneficiary name','name')+field('Account number','account')+field('IFSC','ifsc'),'Add Beneficiary','beneficiary')}${panel('Saved beneficiaries',table(['Name','Account','IFSC','Action'],db.beneficiaries.map((b,i)=>`<tr><td>${esc(b.name)}</td><td>${esc(b.account)}</td><td>${esc(b.ifsc)}</td><td><button class="ip-btn danger" data-delete="beneficiary:${i}">Delete</button></td></tr>`)))}`;
if(v==='pay-bills')return form('Pay a demo bill',field('Bill type','type','select','<option>Electricity</option><option>Mobile</option><option>DTH</option><option>Water</option>')+field('Consumer / mobile number','consumer')+field('Amount (₹)','amount','number','min="1" step="0.01"'),'Pay Bill','bill');
if(v==='cheques')return `${form('Request cheque book',field('Number of leaves','leaves','select','<option>25</option><option>50</option><option>100</option>'),'Submit Request','cheque')}${form('Stop cheque payment',field('Cheque number','number')+field('Reason','reason'),'Stop Cheque','stop-cheque')}${panel('Cheque requests',table(['Request','Status'],db.cheques.map(c=>`<tr><td>${esc(c.ref)}</td><td>${esc(c.status)}</td></tr>`)))}`;
if(v==='statements')return `<div class="ip-toolbar"><label>From <input type="date" id="fromDate"></label><label>To <input type="date" id="toDate"></label><button class="ip-btn" data-export="bank">Download CSV</button></div>${panel('Mini statement · Latest 10',table(['Reference','Description','Type','Amount','Date'],tx.slice().reverse().slice(0,10).map(t=>`<tr><td>${esc(t.id)}</td><td>${esc(t.note||t.type)}</td><td>${esc(t.type)}</td><td>${money(t.amount)}</td><td>${new Date(t.date).toLocaleString()}</td></tr>`)))}`;
if(v==='transactions')return `<div class="ip-toolbar"><input id="txSearch" placeholder="Filter by type or reference"><select id="txType"><option value="">All transactions</option><option>Deposit</option><option>Withdrawal</option><option>Transfer</option><option>Bill Payment</option></select></div>${panel('Transaction history',table(['Reference','Type','Amount','Description','Date'],tx.slice().reverse().map(t=>`<tr><td>${esc(t.id)}</td><td>${esc(t.type)}</td><td>${money(t.amount)}</td><td>${esc(t.note)}</td><td>${new Date(t.date).toLocaleDateString()}</td></tr>`)))}`;
if(v==='profile')return form('Update customer profile',field('Full name','name','text',`value="${esc(db.user.name)}"`)+field('Mobile','mobile','tel',`value="${esc(db.profile.mobile)}"`)+field('Address','address','text',`value="${esc(db.profile.address)}"`)+field('KYC status','kyc','select',`<option ${db.profile.kyc==='Pending'?'selected':''}>Pending</option><option ${db.profile.kyc==='Submitted'?'selected':''}>Submitted</option><option ${db.profile.kyc==='Verified'?'selected':''}>Verified</option>`),'Save Profile','profile');
if(v==='logout')return `<section class="ip-form"><h3>Logout and session validation</h3><p>End the demo banking session. Account data remains available in local demo storage.</p><button class="ip-btn danger" data-action-button="logout">Logout now</button></section>`;return `<section class="ip-form"><h3>Banking practice</h3><p>Choose an operation from the menu.</p></section>`}

function shopView(v){
const total=db.cart.reduce((s,c)=>s+c.price*c.qty,0),disc=total*db.coupon/100;
if(v==='dashboard')return `<section class="storefront-hero"><div><span>THE SELENIUMQA EDIT</span><h1>Everyday finds.<br><em>Better little moments.</em></h1><p>Explore a curated collection across fashion, accessories, tech and home essentials.</p><button class="ip-btn" data-view="products">Explore the collection →</button><small>${db.products.length} products · ${new Set(db.products.map(p=>p[1])).size} categories</small></div><img data-fallback="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85" alt="Fashion shopping collection"></section><section class="store-section"><div class="store-section-head"><div><small>FIND YOUR STYLE</small><h3>Shop by category</h3></div><button data-view="products">View all products →</button></div><div class="store-categories">${[...new Set(db.products.map(p=>p[1]))].map((c,i)=>`<button data-category-jump="${esc(c)}"><span>${['✦','▤','◒','♧','⌁','◉','◷','▱','⌘','⌂','✿','◎','▣','◇'][i%14]}</span><b>${esc(c)}</b></button>`).join('')}</div></section><section class="store-section"><div class="store-section-head"><div><small>POPULAR RIGHT NOW</small><h3>Featured for you</h3></div><button data-view="products">Shop all ${db.products.length} products →</button></div>${products(db.products.filter((p,i)=>db.products.findIndex(x=>x[1]===p[1])===i).slice(0,8))}</section><section class="store-promo"><div><small>DEMO SHOPPING EXPERIENCE</small><h3>Your next favourite is waiting.</h3><p>Add products to your bag, save favourites and complete a simulated checkout.</p></div><button class="ip-btn" data-view="products">Start shopping →</button></section>`;
if(v==='register')return `<section class="store-auth-shell"><form class="store-auth-card" data-action="register"><span class="store-auth-kicker">WELCOME TO EVERYDAY STORE</span><h2>Create your account</h2><p>Sign up to save favourites and manage your demo orders.</p><div class="store-auth-fields"><label>Full name<input name="name" type="text" placeholder="Enter your full name" autocomplete="name" required></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autocomplete="email" required></label><label>Password<input name="password" type="password" placeholder="Create a password" minlength="8" autocomplete="new-password" required></label></div><label class="store-auth-terms"><input name="terms" type="checkbox" value="accepted" required><span>I agree to the demo store terms and conditions.</span></label><button class="store-auth-submit" type="submit">Create account <span>→</span></button><div class="store-auth-switch">Already registered? <button type="button" data-view="login">Sign in</button></div></form></section>`;
if(v==='login')return `<section class="store-auth-shell"><form class="store-auth-card" data-action="login"><span class="store-auth-kicker">WELCOME BACK</span><h2>Sign in to your account</h2><p>Enter your demo account details to continue shopping.</p><div class="store-auth-fields"><label>Email address<input name="email" type="email" placeholder="you@example.com" autocomplete="email" required></label><label>Password<input name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required></label></div><button class="store-auth-submit" type="submit">Login <span>→</span></button><div class="store-auth-switch">New to Everyday Store? <button type="button" data-view="register">Create an account</button></div></form></section>`;
if(v==='forgot-password')return form('Password reset',field('Registered email','email','email'),'Send reset link (demo)','forgot');
if(v==='products')return `<section class="catalog-heading"><div><span>THE FULL COLLECTION</span><h1>Find your next favourite.</h1><p>Explore ${db.products.length} products across ${new Set(db.products.map(p=>p[1])).size} collections. Use the filters to narrow your search.</p></div><strong>${db.products.length} PRODUCTS</strong></section><div class="catalog-layout"><aside class="store-filter-panel"><div class="filter-panel-head"><div><small>REFINE YOUR SEARCH</small><h2>Filters</h2></div><button class="filter-reset" id="resetFilters" type="button">Clear all</button></div><div class="filter-block"><label class="filter-title" for="productSearch">Search products</label><input class="filter-control" id="productSearch" type="search" placeholder="Try t-shirts, watches…"></div><div class="filter-block"><div class="filter-title">Categories</div><div class="category-check-list">${[...new Set(db.products.map(p=>p[1]))].map(c=>`<label class="category-check"><input type="checkbox" class="category-choice" value="${esc(c)}"><span>${esc(c)}</span><small>${db.products.filter(p=>p[1]===c).length}</small></label>`).join('')}</div></div><div class="filter-block"><div class="filter-title">Price range <span id="priceRangeLabel">₹0 – ₹7,000</span></div><div class="price-inputs"><label><small>Min price</small><input id="minPrice" type="number" min="0" max="7000" value="0" aria-label="Minimum price"></label><label><small>Max price</small><input id="maxPrice" type="number" min="0" max="7000" value="7000" aria-label="Maximum price"></label></div><input id="priceSlider" class="price-slider" type="range" min="0" max="7000" step="100" value="7000" aria-label="Maximum price slider"></div><div class="filter-block"><label class="filter-title" for="productSort">Sort products</label><select class="filter-control" id="productSort"><option value="featured">Featured</option><option value="asc">Price: low to high</option><option value="desc">Price: high to low</option><option value="name">Name: A to Z</option></select></div><p class="filter-note">All products are demo items for QA practice.</p></aside><section class="catalog-results"><div class="catalog-resultbar"><span id="catalogResultCount">Showing ${db.products.length} of ${db.products.length} products</span><span>Free demo delivery · Secure demo checkout</span></div><div id="productList">${products(db.products)}</div></section></div>`;
if(v==='reviews')return `${form('Write a product review',field('Product','product','select',db.products.map(p=>`<option>${p[0]}</option>`).join(''))+field('Rating','rating','select','<option>5</option><option>4</option><option>3</option><option>2</option><option>1</option>')+field('Review','review'),'Submit Review','review')}${panel('Published demo reviews',table(['Product','Rating','Review'],(db.reviews||[]).map(r=>`<tr><td>${esc(r.product)}</td><td>${esc(r.rating)}/5</td><td>${esc(r.review)}</td></tr>`)))}`;
if(v==='product-details')return panel('Product details',`<p>Choose a product from the catalog and inspect its description, available variants, price and stock.</p><button class="ip-btn" data-view="products">Back to products</button>`);
if(v==='wishlist')return panel('Saved wishlist',products(db.products.filter(p=>db.wishlist.includes(p[0]))));
if(v==='cart')return `${panel('Your shopping cart',table(['Product','Unit price','Qty','Line total','Action'],db.cart.map((c,i)=>`<tr><td>${esc(c.name)}</td><td>${money(c.price)}</td><td><div class="quantity-stepper"><button type="button" class="qty-btn" data-qty="${i}:-1" aria-label="Decrease quantity">−</button><span class="qty-value">${c.qty}</span><button type="button" class="qty-btn" data-qty="${i}:1" aria-label="Increase quantity">+</button></div></td><td>${money(c.price*c.qty)}</td><td><button class="ip-btn danger" data-remove-cart="${i}">Remove</button></td></tr>`)))}<div class="ip-grid">${stat('Subtotal',money(total))}${stat('Discount',money(disc),db.coupon+'% coupon')}${stat('Grand total',money(total-disc))}</div>${form('Apply coupon',field('Coupon code','coupon'),'Apply Coupon','coupon')}<div class="ip-actions"><button class="ip-btn" data-view="checkout">Proceed to Checkout</button></div>`;
if(v==='address')return `${form('Add delivery address',field('Full name','name')+field('Phone','phone','tel')+field('Address','address')+field('City','city')+field('PIN code','pin'),'Save Address','address')}${panel('Saved addresses',table(['Name','Address','City','PIN'],db.addresses.map(a=>`<tr><td>${esc(a.name)}</td><td>${esc(a.address)}</td><td>${esc(a.city)}</td><td>${esc(a.pin)}</td></tr>`)))}`;
if(v==='checkout')return `${panel('Order summary',`<p>${db.cart.length} product lines · ${money(total-disc)} payable</p>`)}${form('Checkout and simulated payment',`<div class="ip-field"><label>Delivery address</label><select name="address"><option value="">Choose address</option>${db.addresses.map((a,i)=>`<option value="${i}">${esc(a.address)}, ${esc(a.city)}</option>`).join('')}</select></div><div class="ip-field"><label>Payment method</label><select name="method"><option>Demo Card</option><option>Demo UPI</option><option>Cash on Delivery</option><option>Simulate Declined Payment</option></select></div><div class="ip-field"><label>Demo card / UPI reference (optional)</label><input name="reference" placeholder="TEST-PAY-001"></div>`,'Place Demo Order','checkout')}`;
if(v==='orders')return panel('Order history',table(['Order ID','Items','Total','Status','Action'],db.orders.map((o,i)=>`<tr><td>${esc(o.id)}</td><td>${o.items.length}</td><td>${money(o.total)}</td><td><span class="ip-pill">${esc(o.status)}</span></td><td><button class="ip-btn secondary" data-order-action="track:${i}">View status</button></td></tr>`)));
return `<section class="ip-form"><h3>Shopping practice</h3><p>Choose a workflow from the menu.</p></section>`;
}

const productPhotoSet=(...files)=>files.map(file=>'../assets/store-products/'+file);
const imageFallbacks={
  'sunglasses':productPhotoSet('sunglasses.webp','sunglasses-2.webp','sunglasses-3.webp','sunglasses-5.webp','hats.webp'),
  't-shirts':productPhotoSet('t-shirts.webp','t-shirts-2.webp','t-shirts-3.webp','t-shirts-4.webp','t-shirts-5.webp'),
  'shirts':productPhotoSet('shirts.webp','t-shirts-2.webp','t-shirts-3.webp','t-shirts-4.webp','t-shirts-5.webp'),
  'pants':productPhotoSet('pants.webp','pants-2.webp','pants-3.webp','pants-4.webp','pants-5.webp'),
  'jeans':productPhotoSet('pants.webp','pants-2.webp','pants-3.webp','pants-4.webp','pants-5.webp'),
  'shorts':productPhotoSet('pants.webp','shorts-2.webp','shorts-3.webp','shorts-4.webp','shorts-5.webp'),
  'dresses':productPhotoSet('dresses.webp','shirts.webp','t-shirts-2.webp','t-shirts-3.webp','sports.webp'),
  'shoes':productPhotoSet('shoes.webp','shoes-2.webp','shoes-3.webp','shoes-4.webp','shoes-5.webp'),
  'watches':productPhotoSet('watches.webp','watches-2.webp','watches-3.webp','watches-4.webp','watches-5.webp'),
  'hats':productPhotoSet('hats.webp','hats-2.webp','hats-3.webp','hats-4.webp','hats-5.webp'),
  'pen drives':productPhotoSet('pen-drives.webp','pen-drives-2.webp','pen-drives-3.webp','pen-drives-4.webp','pen-drives-5.webp'),
  'hard disks':productPhotoSet('hard-disks.webp','hard-disks-2.webp','hard-disks-3.webp','hard-disks-4.webp','hard-disks-5.webp'),
  'mobile phones':productPhotoSet('mobile-phones.webp','mobile-phones-2.webp','mobile-phones-3.webp','mobile-phones-4.webp','mobile-phones-5.webp'),
  'power banks':productPhotoSet('mobile-phones.webp','power-banks-2.webp','power-banks-3.webp','power-banks-4.webp','power-banks-5.webp'),
  'headphones':productPhotoSet('headphones.webp','headphones-2.webp','headphones-3.webp','headphones-4.webp','headphones-5.webp'),
  'electronics':productPhotoSet('headphones.webp','keyboards.webp','mice.webp','speakers.webp','laptops.webp'),
  'keyboards':productPhotoSet('keyboards.webp','keyboards-2.webp','keyboards-3.webp','keyboards-4.webp','keyboards-5.webp'),
  'mice':productPhotoSet('mice.webp','mice-2.webp','mice-3.webp','mice-4.webp','keyboards.webp'),
  'laptops':productPhotoSet('laptops.webp','laptops-2.webp','laptops-3.webp','laptops-4.webp','laptops-5.webp'),
  'cameras':productPhotoSet('cameras.webp','cameras-2.webp','cameras-5.webp','mobile-phones.webp','laptops.webp'),
  'speakers':productPhotoSet('speakers.webp','speakers-2.webp','speakers-3.webp','speakers-4.webp','headphones.webp'),
  'bags':productPhotoSet('bags.webp','bags-2.webp','bags-3.webp','bags-4.webp','bags-5.webp'),
  'wallets':productPhotoSet('wallets.webp','wallets-2.webp','wallets-3.webp','wallets-4.webp','wallets-5.webp'),
  'belts':productPhotoSet('wallets.webp','belts-2.webp','belts-3.webp','belts-4.webp','belts-5.webp'),
  'home & kitchen':productPhotoSet('home-kitchen.webp','bags.webp','books.webp','sports.webp','speakers.webp'),
  'beauty':productPhotoSet('beauty.webp','sunglasses.webp','hats.webp','bags.webp','dresses.webp'),
  'sports':productPhotoSet('sports.webp','shoes.webp','t-shirts.webp','pants.webp','bags.webp'),
  'books':productPhotoSet('books.webp','home-kitchen.webp','laptops.webp','bags.webp','wallets.webp'),
  'accessories':productPhotoSet('hats.webp','wallets.webp','bags.webp','belts-2.webp','sunglasses.webp')
};

function products(list){
  return list.length?`<div class="ip-products">${list.map(p=>{
    const category=String(p[1]||'').trim().toLowerCase();
    const categoryPhotos=imageFallbacks[category]||imageFallbacks.accessories;
    const categoryProducts=db.products.filter(item=>
      String(item[1]||'').trim().toLowerCase()===category
    );
    const productKey=String(p[5]||p[0]);
    const productIndex=categoryProducts.findIndex(item=>
      String(item[5]||item[0])===productKey
    );
    const fallback=categoryPhotos[Math.max(0,productIndex)%categoryPhotos.length];
    const image=String(p[4]||'');
    const photo=/^https?:\/\//i.test(image)
      ? image
      : image
        ? 'https://images.unsplash.com/'+image+'?auto=format&fit=crop&w=900&q=82'
        : fallback;
    return `<article class="ip-product">
      <div class="product-photo">
        <img loading="lazy" data-fallback="${fallback}" src="${esc(photo)}" alt="${esc(p[0])}">
        <span class="photo-fallback-label">${esc(p[1])}</span>
        <button class="photo-wishlist" data-wish="${esc(p[0])}" aria-label="Save ${esc(p[0])} to wishlist">♡</button>
      </div>
      <div class="product-category">${esc(p[1])}</div>
      <h3>${esc(p[0])}</h3>
      <p>${Number(p[3]||0)} available · Free demo delivery</p>
      <b>${money(p[2])}</b>
      <div class="product-actions">
        <button class="ip-btn" data-add-cart="${esc(p[0])}" ${Number(p[3]||0)<1?'disabled':''}>Add to bag</button>
        <button class="ip-btn secondary" data-wish="${esc(p[0])}" aria-label="Add to wishlist">♡</button>
      </div>
    </article>`;
  }).join('')}</div>`:'<div class="store-empty"><b>No products match these filters.</b><span>Try a different category or widen your price range.</span></div>';
}

async function loadSupabaseProducts(client){
  const [productResult,categoryResult]=await Promise.all([
    client.from('ecommerce_products')
      .select('id,category_id,name,slug,sku,description,price,compare_at_price,image_url,stock_quantity,is_active')
      .eq('is_active',true)
      .order('id'),
    client.from('ecommerce_categories')
      .select('id,name')
      .order('id')
  ]);

  if(productResult.error)throw productResult.error;
  if(categoryResult.error)throw categoryResult.error;

  const rows=productResult.data||[];
  const categories=categoryResult.data||[];

  if(!rows.length)throw new Error('No active products found in ecommerce_products.');

  const categoryNames=new Map(categories.map(category=>[
    String(category.id),category.name
  ]));

  db.products=rows.map(product=>[
    product.name,
    categoryNames.get(String(product.category_id))||'Other',
    Number(product.price||0),
    Number(product.stock_quantity||0),
    product.image_url||'',
    product.id
  ]);

  save();
  console.log('Supabase products loaded:',db.products.length);
}

// ============================================
// SUPABASE CART AND WISHLIST
// ============================================

async function loadSupabaseCartAndWishlist(client){

  if(!db.user?.id){
    db.cart=[];
    db.wishlist=[];
    return;
  }

  const userId=db.user.id;

  // Load cart rows
  const {data:cartRows,error:cartError}=await client
    .from('ecommerce_cart_items')
    .select('id,product_id,quantity')
    .eq('user_id',userId);

  if(cartError)throw cartError;

  // Load wishlist rows
  const {data:wishlistRows,error:wishlistError}=await client
    .from('ecommerce_wishlist_items')
    .select('id,product_id')
    .eq('user_id',userId);

  if(wishlistError)throw wishlistError;

  const productIds=[
    ...new Set([
      ...(cartRows||[]).map(item=>item.product_id),
      ...(wishlistRows||[]).map(item=>item.product_id)
    ])
  ];

  let productMap=new Map();

  if(productIds.length){
    const {data:products,error:productsError}=await client
      .from('ecommerce_products')
      .select('id,name,price,stock_quantity,image_url')
      .in('id',productIds);

    if(productsError)throw productsError;

    productMap=new Map(
      (products||[]).map(product=>[
        String(product.id),
        product
      ])
    );
  }

  // Convert Supabase cart rows into the existing frontend format
  db.cart=(cartRows||[])
    .map(item=>{
      const product=productMap.get(String(item.product_id));

      if(!product)return null;

      return {
        id:item.id,
        product_id:product.id,
        name:product.name,
        price:Number(product.price),
        qty:Number(item.quantity),
        stock:Number(product.stock_quantity||0)
      };
    })
    .filter(Boolean);

  // Convert Supabase wishlist rows into existing frontend format
  db.wishlist=(wishlistRows||[])
    .map(item=>{
      const product=productMap.get(String(item.product_id));
      return product?product.name:null;
    })
    .filter(Boolean);

  console.log('Supabase products, cart and wishlist helpers ready.');
}

// ============================================
// SUPABASE E-COMMERCE WRITE + READ HELPERS
// ============================================
async function addSupabaseCartItem(product){
  const client=window.seleniumQA;
  if(!client?.from||!db.user?.id)throw new Error('Please sign in before adding items to your bag.');
  if(!product?.[5])throw new Error('Product ID is missing. Refresh the page and try again.');
  const {data:existing,error:findError}=await client.from('ecommerce_cart_items')
    .select('id,quantity').eq('user_id',db.user.id).eq('product_id',product[5]).maybeSingle();
  if(findError)throw findError;
  const nextQty=Number(existing?.quantity||0)+1;
  if(nextQty>Number(product[3]||0))throw new Error('Maximum available stock reached.');
  const result=existing
    ? await client.from('ecommerce_cart_items').update({quantity:nextQty}).eq('id',existing.id).eq('user_id',db.user.id)
    : await client.from('ecommerce_cart_items').insert({user_id:db.user.id,product_id:product[5],quantity:1});
  if(result.error)throw result.error;
  await loadSupabaseCartAndWishlist(client);
}

async function toggleSupabaseWishlist(product){
  const client=window.seleniumQA;
  if(!client?.from||!db.user?.id)throw new Error('Please sign in before updating your wishlist.');
  if(!product?.[5])throw new Error('Product ID is missing. Refresh the page and try again.');
  const {data:existing,error:findError}=await client.from('ecommerce_wishlist_items')
    .select('id').eq('user_id',db.user.id).eq('product_id',product[5]).maybeSingle();
  if(findError)throw findError;
  const result=existing
    ? await client.from('ecommerce_wishlist_items').delete().eq('id',existing.id).eq('user_id',db.user.id)
    : await client.from('ecommerce_wishlist_items').insert({user_id:db.user.id,product_id:product[5]});
  if(result.error)throw result.error;
  await loadSupabaseCartAndWishlist(client);
}

async function updateSupabaseCartItem(item,quantity){
  const client=window.seleniumQA;
  if(!client?.from||!db.user?.id||!item?.id)throw new Error('Cart item or signed-in user information is missing.');
  const product=db.products.find(p=>String(p[5])===String(item.product_id));
  if(quantity>0&&product&&quantity>Number(product[3]||0))throw new Error('Maximum available stock reached.');
  const result=quantity<1
    ? await client.from('ecommerce_cart_items').delete().eq('id',item.id).eq('user_id',db.user.id)
    : await client.from('ecommerce_cart_items').update({quantity}).eq('id',item.id).eq('user_id',db.user.id);
  if(result.error)throw result.error;
  await loadSupabaseCartAndWishlist(client);
}

async function loadSupabaseAddresses(client){
  if(!db.user?.id){db.addresses=[];return;}
  const {data,error}=await client.from('ecommerce_addresses').select('*')
    .eq('user_id',db.user.id).order('created_at',{ascending:false});
  if(error)throw error;
  db.addresses=(data||[]).map(a=>({
    id:a.id,name:a.full_name,phone:a.phone,address:a.address_line,
    city:a.city,pin:a.postal_code,is_default:!!a.is_default
  }));
}

async function saveSupabaseAddress(address){
  const client=window.seleniumQA;
  if(!client?.from||!db.user?.id)throw new Error('Please sign in before saving a delivery address.');
  const {error}=await client.from('ecommerce_addresses').insert({
    user_id:db.user.id,full_name:address.name,phone:address.phone,
    address_line:address.address,city:address.city,postal_code:address.pin,
    is_default:db.addresses.length===0
  });
  if(error)throw error;
  await loadSupabaseAddresses(client);
}

async function loadSupabaseOrders(client){
  if(!db.user?.id){db.orders=[];return;}
  const {data:orders,error}=await client.from('ecommerce_orders').select('*')
    .eq('user_id',db.user.id).order('created_at',{ascending:false});
  if(error)throw error;
  const orderRows=orders||[];
  const ids=orderRows.map(o=>o.id).filter(Boolean);
  let itemRows=[];
  if(ids.length){
    const {data,error:itemError}=await client.from('ecommerce_order_items').select('*').in('order_id',ids);
    if(itemError)throw itemError;
    itemRows=itemRows.concat(data||[]);
  }
  db.orders=orderRows.map(o=>{
    const rows=itemRows.filter(i=>String(i.order_id)===String(o.id));
    const items=rows.map(i=>({
      name:i.product_name||i.name||i.title||('Product '+(i.product_id||'')),
      product_id:i.product_id,qty:Number(i.quantity||i.qty||1),
      price:Number(i.unit_price??i.price??i.product_price??0)
    }));
    return {
      id:String(o.order_number||o.order_code||o.id),database_id:o.id,
      items,total:Number(o.total_amount??o.total??o.grand_total??0),
      status:o.status||'Confirmed',method:o.payment_method||'Online',
      date:o.created_at||o.order_date||new Date().toISOString()
    };
  });
}

async function refreshSupabaseShopperData(client){
  await Promise.all([
    loadSupabaseCartAndWishlist(client),
    loadSupabaseAddresses(client),
    loadSupabaseOrders(client)
  ]);
}

function getFormData(f){return Object.fromEntries(new FormData(f).entries())}

content.addEventListener('error',e=>{
  const img=e.target;
  if(!(img instanceof HTMLImageElement))return;
  const productPhoto=img.closest('.product-photo');
  const heroPhoto=img.closest('.storefront-hero');
  if(!productPhoto&&!heroPhoto)return;
  if(!img.dataset.fallbackTried&&img.dataset.fallback){
    img.dataset.fallbackTried='1';
    img.src=img.dataset.fallback;
    return;
  }
  img.style.display='none';
  if(productPhoto)productPhoto.classList.add('image-unavailable');
  if(heroPhoto)heroPhoto.classList.add('hero-image-unavailable');
},{capture:true});

content.addEventListener('submit',async e=>{
  const f=e.target.closest('form[data-action]');
  if(!f)return;
  e.preventDefault();
  const a=f.dataset.action,d=getFormData(f);
  try{
    if(kind==='banking'){
      if(a==='open-account'){
  const client=window.seleniumQA;

  if(!client?.auth){
    throw new Error('Supabase connection is unavailable.');
  }

  if(!d.name||!d.email||!d.mobile||!d.password||!d.type||!d.address){
    throw new Error('Please complete all account details.');
  }

  if(!/^[0-9]{10}$/.test(d.mobile)){
    throw new Error('Enter a valid 10-digit mobile number.');
  }

  const initialDeposit=Number(d.initial||0);

  if(!Number.isFinite(initialDeposit)||initialDeposit<0){
    throw new Error('Enter a valid initial deposit.');
  }

  // Create the customer in Supabase Authentication
  const {data:signupData,error:signupError}=await client.auth.signUp({
    email:d.email.trim(),
    password:d.password,
    options:{
      data:{
        full_name:d.name.trim()
      }
    }
  });

  if(signupError)throw signupError;

  // The database function requires an authenticated session.
  if(!signupData.session){
    throw new Error(
      'Registration created, but no active session was returned. For this practice project, disable email confirmation in Supabase Authentication settings and try again.'
    );
  }

  // Create the bank account and opening deposit securely in Supabase.
  const {data:accountData,error:accountError}=await client.rpc(
    'open_banking_account',
    {
      p_full_name:d.name.trim(),
      p_mobile:d.mobile.trim(),
      p_account_type:d.type,
      p_address:d.address.trim(),
      p_initial_deposit:initialDeposit
    }
  );

  if(accountError)throw accountError;

  const result=Array.isArray(accountData)
    ?accountData[0]
    :accountData;

  if(!result?.success||!result.account_number){
    throw new Error('Account creation response was incomplete.');
  }

  // Update the existing Banking interface using the saved account.
  db.user={
    id:signupData.user.id,
    name:d.name.trim(),
    email:d.email.trim(),
    logged:true
  };

  db.account={
    id:result.account_id,
    number:result.account_number,
    type:result.account_type,
    ifsc:'NSBK0001042',
    branch:'Demo City',
    balance:Number(result.balance||0),
    status:'Active'
  };

  db.accountOpened=true;

  db.transactions=db.transactions||[];

  if(initialDeposit>0){
    db.transactions.push({
      id:'Opening Deposit',
      type:'Opening Deposit',
      amount:initialDeposit,
      date:new Date().toISOString(),
      note:'Initial deposit saved in Supabase'
    });
  }

  save();

  say(
    'Account opened successfully! Account number: '+
    result.account_number
  );

  render('accounts');
}

else if(a==='login'){
  const client=window.seleniumQA;

  if(!client?.auth){
    throw new Error('Supabase connection is unavailable.');
  }

  const {data:loginData,error:loginError}=await client.auth.signInWithPassword({
    email:d.email.trim(),
    password:d.password
  });

  if(loginError)throw loginError;

  const user=loginData.user;

  const {data:account,error:accountError}=await client
    .from('banking_accounts')
    .select('*')
    .eq('user_id',user.id)
    .maybeSingle();

  if(accountError)throw accountError;

  if(!account){
    await client.auth.signOut();
    throw new Error('No banking account found for this login. Please open an account first.');
  }

  db.user={
    id:user.id,
    name:account.full_name,
    email:account.email,
    logged:true
  };

  db.account={
    id:account.id,
    number:account.account_number,
    type:account.account_type,
    ifsc:'NSBK0001042',
    branch:'Demo City',
    balance:Number(account.balance||0),
    status:account.account_status
  };

  db.accountOpened=true;

  const {data:transactions,error:transactionError}=await client
    .from('banking_transactions')
    .select('*')
    .eq('account_id',account.id)
    .order('created_at',{ascending:false});

  if(transactionError)throw transactionError;

  db.transactions=(transactions||[]).map(t=>({
    id:t.transaction_reference,
    type:t.transaction_type,
    amount:Number(t.amount||0),
    date:t.created_at,
    note:t.description||''
  }));

  save();

  say('Login successful. Welcome '+db.user.name);
  render('dashboard');
}

else if(['deposit','withdraw','transfer','bill'].includes(a)){
  const client=window.seleniumQA;

  if(!client?.auth||!db.user?.id){
    throw new Error('Please sign in to your Banking account.');
  }

  const amount=Number(d.amount);

  if(!Number.isFinite(amount)||amount<=0){
    throw new Error('Enter an amount greater than zero.');
  }

  let transactionType='';
  let description=d.note?.trim()||'';

  if(a==='deposit'){
    transactionType='deposit';
    description=description||'Cash deposit';
  }

  if(a==='withdraw'){
    transactionType='withdrawal';
    description=description||'Cash withdrawal';
  }

  if(a==='transfer'){
    if(!d.to?.trim()){
      throw new Error('Enter beneficiary or account number.');
    }
    transactionType='transfer';
    description='To '+d.to.trim()+' · '+(description||'Demo transfer');
  }

  if(a==='bill'){
    if(!d.consumer?.trim()){
      throw new Error('Enter consumer or mobile number.');
    }
    transactionType='bill payment';
    description=(d.type||'Bill')+' · '+d.consumer.trim();
  }

  const {data:result,error:transactionError}=await client.rpc(
    'banking_post_transaction',
    {
      p_transaction_type:transactionType,
      p_amount:amount,
      p_description:description
    }
  );

  if(transactionError)throw transactionError;
  if(!result?.success)throw new Error('Transaction was not completed.');

  const {data:account,error:accountError}=await client
    .from('banking_accounts')
    .select('*')
    .eq('user_id',db.user.id)
    .single();

  if(accountError)throw accountError;

  db.account={
    id:account.id,
    number:account.account_number,
    type:account.account_type,
    ifsc:'NSBK0001042',
    branch:'Demo City',
    balance:Number(account.balance||0),
    status:account.account_status
  };

  const {data:transactions,error:historyError}=await client
    .from('banking_transactions')
    .select('*')
    .eq('account_id',account.id)
    .order('created_at',{ascending:false});

  if(historyError)throw historyError;

  db.transactions=(transactions||[]).map(t=>({
    id:t.transaction_reference,
    type:t.transaction_type,
    amount:Number(t.amount||0),
    date:t.created_at,
    note:t.description||''
  }));

  save();

  say(
    'Transaction successful. Reference: '+
    result.transaction_reference+
    '. Updated balance: '+
    money(db.account.balance)
  );

  render('dashboard');



      }else if(a==='beneficiary'){
        if(!d.name||!d.account||!d.ifsc)throw Error('Complete all beneficiary details.');
        db.beneficiaries.push(d);
        say('Beneficiary added.');
        render('beneficiaries');
      }else if(a==='cheque'){
        db.cheques.push({ref:'CHQ'+Date.now(),status:'Requested · '+d.leaves+' leaves'});
        say('Cheque book request submitted.');
        render('cheques');
      }else if(a==='stop-cheque'){
        if(!d.number)throw Error('Enter cheque number.');
        db.cheques.push({ref:d.number,status:'Stop payment registered'});
        say('Cheque stop request registered.');
        render('cheques');
      }else if(a==='profile'){
        db.user.name=d.name;
        db.profile={mobile:d.mobile,address:d.address,kyc:d.kyc};
        say('Profile updated.');
        render('profile');
      }
    }

    if(kind==='ecommerce'){
      if(a==='register'){
        if(d.terms!=='accepted')throw Error('Please agree to the demo store terms.');
        const {data,error}=await window.seleniumQA.auth.signUp({
          email:d.email,
          password:d.password,
          options:{data:{full_name:d.name}}
        });
        if(error)throw error;
        if(data.session){
          db.user={id:data.user.id,name:d.name,email:data.user.email};
          say('Shopper account created successfully.');
          render('dashboard');
        }else{
          say('Account created. Please verify your email before signing in.');
          render('login');
        }
      }

      if(a==='login'){
        const {data,error}=await window.seleniumQA.auth.signInWithPassword({
          email:d.email,
          password:d.password
        });
        if(error)throw error;
        db.user={
          id:data.user.id,
          name:data.user.user_metadata?.full_name||d.email.split('@')[0],
          email:data.user.email
        };
        say('Welcome '+db.user.name);
        render('dashboard');
      }

      if(a==='forgot')say('If the email exists, a demo reset link has been generated. No email was sent.');
      if(a==='coupon'){
        if(d.coupon.toUpperCase()==='SAVE10'){
          db.coupon=10;
          say('SAVE10 applied: 10% discount.');
        }else{
          db.coupon=0;
          throw Error('Invalid coupon code. Try SAVE10.');
        }
        render('cart');
      }
      if(a==='address'){
        await saveSupabaseAddress(d);
        save();
        say('Delivery address saved to your account.');
        render('address');
      }
      if(a==='review'){
        if(!d.review.trim())throw Error('Enter review text.');
        db.reviews=db.reviews||[];
        db.reviews.push(d);
        say('Review submitted.');
        render('reviews');
      }
      if(a==='checkout'){
        if(!db.user?.id)throw new Error('Please sign in before checkout.');
        if(!db.cart.length)throw new Error('Your cart is empty.');
        if(!d.address)throw new Error('Choose a delivery address first.');
        if(d.method==='Simulate Declined Payment')throw new Error('Demo payment declined. No order was created.');
        const selectedAddress=db.addresses[Number(d.address)];
        if(!selectedAddress?.id)throw new Error('Please select a saved delivery address.');
        // The existing database RPC validates stock, creates the order and order items,
        // decrements inventory, and clears the authenticated user's cart atomically.
        const {data,error}=await window.seleniumQA.rpc('ecommerce_checkout',{p_shipping_fee:0});
        if(error)throw error;
        // Link the saved address to the order using a separate address snapshot.
        // This keeps the checkout RPC responsible for stock and order creation.
        let rpcResult=data;
        if(typeof rpcResult==='string'){
          try{rpcResult=JSON.parse(rpcResult);}catch{}
        }
        let createdOrderId=rpcResult?.order_id||rpcResult?.id||rpcResult?.order?.id;
        if(!createdOrderId){
          const {data:latestOrders,error:latestError}=await window.seleniumQA
            .from('ecommerce_orders').select('id').eq('user_id',db.user.id)
            .order('created_at',{ascending:false}).limit(1);
          if(latestError)throw latestError;
          createdOrderId=latestOrders?.[0]?.id;
        }
        if(!createdOrderId)throw new Error('Checkout completed, but the new order ID could not be located. Check your Supabase Orders table.');
        const addressSnapshot={
          full_name:selectedAddress.name,phone:selectedAddress.phone,
          address_line:selectedAddress.address,city:selectedAddress.city,
          postal_code:selectedAddress.pin
        };
        const {error:addressLinkError}=await window.seleniumQA.from('ecommerce_order_addresses').upsert({
          order_id:createdOrderId,user_id:db.user.id,address_id:selectedAddress.id,
          address_snapshot:addressSnapshot
        },{onConflict:'order_id'});
        if(addressLinkError)throw addressLinkError;
        // Reload authoritative database records; do not create a browser-only order.
        await refreshSupabaseShopperData(window.seleniumQA);
        db.coupon=0;
        save();
        say('Order placed successfully. Reference: '+(data?.order_number||data?.order_id||data?.id||'See order history'));
        render('orders');
      }
    }
    save();
  }catch(err){
    say(err.message);
  }
});

// ============================================
// CLICK HANDLERS
// ============================================

content.addEventListener('click',async e=>{
  const b=e.target.closest('button');
  if(!b)return;

  if(b.dataset.view){
    render(b.dataset.view);
    return;
  }

  if(b.dataset.categoryJump){
    render('products');
    setTimeout(()=>{
      document.querySelectorAll('.category-choice').forEach(c=>{
        c.checked=c.value===b.dataset.categoryJump;
      });
      filterProducts();
    },0);
    return;
  }

  if(b.dataset.addCart){
    try{
      if(!db.user?.id){
        say('Please sign in before adding products to your bag.');
        render('login');
        return;
      }
      const product=db.products.find(p=>p[0]===b.dataset.addCart);
      if(!product)throw new Error('Product not found.');
      await addSupabaseCartItem(product);
      save();
      say(product[0]+' added to your bag.');
      render(window.currentSqaView||'products');
    }catch(error){say(error.message);}
    return;
  }

  if(b.dataset.wish){
    try{
      if(!db.user?.id){
        say('Please sign in to save wishlist items.');
        render('login');
        return;
      }
      const product=db.products.find(p=>p[0]===b.dataset.wish);
      if(!product)throw new Error('Product not found.');
      const wasSaved=db.wishlist.includes(product[0]);
      await toggleSupabaseWishlist(product);
      save();
      say(wasSaved?'Removed from wishlist.':'Added to wishlist.');
      render(window.currentSqaView||'products');
    }catch(error){say(error.message);}
    return;
  }

  if(b.dataset.qty){
    try{
      const [index,change]=b.dataset.qty.split(':').map(Number);
      const item=db.cart[index];
      if(!item)return;
      await updateSupabaseCartItem(item,item.qty+change);
      save();
      render('cart');
    }catch(error){say(error.message);}
    return;
  }

  if(b.dataset.removeCart!==undefined){
    try{
      const item=db.cart[Number(b.dataset.removeCart)];
      if(!item)return;
      await updateSupabaseCartItem(item,0);
      save();
      say('Item removed from your bag.');
      render('cart');
    }catch(error){say(error.message);}
    return;
  }

  if(b.dataset.orderAction){
    const [action,index]=b.dataset.orderAction.split(':');
    const order=db.orders[Number(index)];
    if(!order)return;
    if(action==='track'){
      say('Order '+order.id+' · Status: '+order.status);
    }
    return;
  }

  if(b.dataset.delete){
    const [type,index]=b.dataset.delete.split(':');
    if(type==='beneficiary'){
      db.beneficiaries.splice(Number(index),1);
      save();
      render('beneficiaries');
      say('Beneficiary deleted.');
    }
    return;
  }

  
if(b.dataset.actionButton==='logout'){
  if(kind==='banking'){
    try{
      const client=window.seleniumQA;
      const {error}=await client.auth.signOut();
      if(error)throw error;

      db.user=null;
      db.accountOpened=false;
      db.transactions=[];
      db.beneficiaries=[];
      db.bills=[];
      db.cheques=[];
      save();

      say('You have signed out successfully.');
      render('login');
    }catch(error){
      say(error.message);
    }
  }
  return;
}


  if(b.dataset.export==='bank'){
    const rows=[
      ['Reference','Type','Amount','Description','Date'],
      ...db.transactions.map(t=>[
        t.id,t.type,t.amount,t.note,new Date(t.date).toLocaleString()
      ])
    ];
    download(rows,'bank-transactions.csv');
    return;
  }

  if(b.id==='resetFilters'){
    const q=$('#productSearch');
    const mn=$('#minPrice');
    const mx=$('#maxPrice');
    const slider=$('#priceSlider');
    const sort=$('#productSort');
    if(q)q.value='';
    document.querySelectorAll('.category-choice').forEach(c=>c.checked=false);
    if(mn)mn.value='0';
    if(mx)mx.value='7000';
    if(slider)slider.value='7000';
    if(sort)sort.value='featured';
    filterProducts();
    return;
  }
});

// ============================================
// FILTER AND SEARCH
// ============================================

function filterProducts(){
  const q=($('#productSearch')?.value||'').toLowerCase().trim();

  const categories=[
    ...document.querySelectorAll('.category-choice:checked')
  ].map(x=>x.value);

  const sort=$('#productSort')?.value||'featured';
  const min=Math.max(0,Number($('#minPrice')?.value||0));
  const max=Math.max(min,Number($('#maxPrice')?.value||7000));

  let list=db.products.filter(p=>
    (p[0]+' '+p[1]).toLowerCase().includes(q)&&
    (!categories.length||categories.includes(p[1]))&&
    Number(p[2])>=min&&Number(p[2])<=max
  );

  if(sort==='asc')list.sort((a,b)=>a[2]-b[2]);
  if(sort==='desc')list.sort((a,b)=>b[2]-a[2]);
  if(sort==='name')list.sort((a,b)=>a[0].localeCompare(b[0]));

  const target=$('#productList');
  if(target)target.innerHTML=products(list);

  const count=$('#catalogResultCount');
  if(count)count.textContent=`Showing ${list.length} of ${db.products.length} products`;

  const label=$('#priceRangeLabel');
  if(label)label.textContent=`${money(min)} – ${money(max)}`;

  const slider=$('#priceSlider');
  if(slider&&document.activeElement!==slider)slider.value=String(max);
}

content.addEventListener('change',e=>{
  if(
    ['productSort','minPrice','maxPrice','priceSlider'].includes(e.target.id)||
    e.target.classList.contains('category-choice')
  ){
    filterProducts();
  }
});

content.addEventListener('input',e=>{
  if(e.target.id==='priceSlider'){
    const maxInput=$('#maxPrice');
    if(maxInput)maxInput.value=e.target.value;
  }

  if(
    ['productSearch','minPrice','maxPrice','priceSlider'].includes(e.target.id)
  ){
    filterProducts();
  }

  if(e.target.id==='txSearch'||e.target.id==='txType'){
    const search=$('#txSearch')?.value.toLowerCase()||'';
    const type=$('#txType')?.value||'';

    document.querySelectorAll('.ip-table tbody tr').forEach(row=>{
      row.hidden=!(
        row.innerText.toLowerCase().includes(search)&&
        (!type||row.innerText.includes(type))
      );
    });
  }
});

// ============================================
// CSV DOWNLOAD
// ============================================

function download(rows,name){
  const csv=rows.map(row=>
    row.map(value=>'"'+String(value??'').replace(/"/g,'""')+'"').join(',')
  ).join('\n');

  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');

  link.href=url;
  link.download=name;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

// ============================================
// NAVIGATION
// ============================================

document.querySelectorAll('.ip-nav button').forEach(button=>{
  button.addEventListener('click',()=>{
    render(button.dataset.view);
  });
});

document.querySelectorAll('.store-nav button').forEach(button=>{
  button.addEventListener('click',async()=>{
    if(button.dataset.view==='logout'){
      try{
        const client=window.seleniumQA;
        if(!client?.auth)throw new Error('Supabase connection is unavailable.');

        const {error}=await client.auth.signOut();
        if(error)throw error;

        db.user=null;
        db.cart=[];
        db.wishlist=[];
        db.addresses=[];
        db.orders=[];
        save();

        say('You have signed out successfully.');
        render('dashboard');
      }catch(error){say(error.message);}
      return;
    }

    render(button.dataset.view);
  });
});

document.querySelectorAll('[data-open-view]').forEach(button=>{
  button.addEventListener('click',()=>{
    render(button.dataset.openView);
    window.scrollTo({top:350,behavior:'smooth'});
  });
});

// ============================================
// INITIALIZE PROJECT
// ============================================

async function initializeProject(){
  const initialView=kind==='ecommerce'
    ?localStorage.getItem(VIEW_KEY)||'dashboard'
    :'dashboard';

  // Banking continues to use its existing local demo data.
  
if(kind==='banking'){
  const client=window.seleniumQA;

  try{
    if(!client?.auth)throw new Error('Supabase connection unavailable.');

    const {data,error}=await client.auth.getSession();
    if(error)throw error;

    const user=data?.session?.user;

    if(!user){
  db.user=null;
  db.accountOpened=false;
  db.transactions=[];
  render('login');
  return;
}

    const {data:account,error:accountError}=await client
      .from('banking_accounts')
      .select('*')
      .eq('user_id',user.id)
      .maybeSingle();

    if(accountError)throw accountError;

    if(!account){
  db.user=null;
  db.accountOpened=false;
  db.transactions=[];
  await client.auth.signOut();
  render('login');
  say('No banking account found.');
  return;
}

    db.user={
      id:user.id,
      name:account.full_name,
      email:account.email,
      logged:true
    };

    db.account={
      id:account.id,
      number:account.account_number,
      type:account.account_type,
      ifsc:'NSBK0001042',
      branch:'Demo City',
      balance:Number(account.balance||0),
      status:account.account_status
    };

    db.accountOpened=true;

    const {data:transactions,error:txError}=await client
      .from('banking_transactions')
      .select('*')
      .eq('account_id',account.id)
      .order('created_at',{ascending:false});

    if(txError)throw txError;

    db.transactions=(transactions||[]).map(t=>({
      id:t.transaction_reference,
      type:t.transaction_type,
      amount:Number(t.amount||0),
      date:t.created_at,
      note:t.description||''
    }));

    save();
    render('dashboard');
    say('Banking account loaded successfully.');

  }catch(error){
  console.error(error);
  db.user=null;
  db.accountOpened=false;
  db.transactions=[];
  render('login');
  say(error.message);
}

  return;
}

if(kind!=='ecommerce'){
  render();
  save();
  return;
}


  const client=window.seleniumQA;

  if(!client?.auth){
    db.user=null;
    render(initialView);
    say('Supabase connection is unavailable. Check supabase-client.js.');
    return;
  }

  try{
    const {data,error}=await client.auth.getSession();
    if(error)throw error;

    const sessionUser=data?.session?.user;

    db.user=sessionUser?{
      id:sessionUser.id,
      name:sessionUser.user_metadata?.full_name||
        sessionUser.email?.split('@')[0]||'Shopper',
      email:sessionUser.email
    }:null;

    await loadSupabaseProducts(client);
    await refreshSupabaseShopperData(client);

    render(initialView);
    save();

    say('Loaded '+db.products.length+' products from Supabase.');

  }catch(error){
    console.error('E-Commerce Supabase initialization failed:',error);
    render(initialView);
    say('Could not load Supabase data: '+error.message);
  }

  // Refresh shopper information when authentication changes.
  client.auth.onAuthStateChange((event,session)=>{
    if(![
      'SIGNED_IN',
      'SIGNED_OUT',
      'TOKEN_REFRESHED',
      'USER_UPDATED'
    ].includes(event))return;

    const user=session?.user;

    db.user=user?{
      id:user.id,
      name:user.user_metadata?.full_name||
        user.email?.split('@')[0]||'Shopper',
      email:user.email
    }:null;

    if(user){
      refreshSupabaseShopperData(client).then(()=>{
        save();
        render(window.currentSqaView||'dashboard');
      }).catch(error=>{
        console.error('Could not reload shopper data:',error);
        say('Could not load saved shopping data: '+error.message);
        render(window.currentSqaView||'dashboard');
      });
    }else{
      db.cart=[];
      db.wishlist=[];
      db.addresses=[];
      db.orders=[];
      save();
      render(window.currentSqaView||'dashboard');
    }
  });
}

// Start the application.
initializeProject();

})();
