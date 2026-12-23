/* Long-form projects. Edit each study below. Media paths stay relative to the Pages site. */
const CaseStudies = (() => {
  const sizes = {
  "scentopia-teardown.jpg": [
    490,
    654
  ],
  "bloom-handheld.jpg": [
    2048,
    1646
  ],
  "plantform-plan.jpg": [
    1456,
    595
  ],
  "plantform-field.jpg": [
    2384,
    1589
  ],
  "scentopia-pilot.jpg": [
    2789,
    2140
  ],
  "scentopia-c4.png": [
    880,
    660
  ],
  "scentopia-portrait.jpg": [
    2544,
    1698
  ],
  "bloom-finishes.jpg": [
    1200,
    963
  ],
  "plantform-study.jpg": [
    1200,
    715
  ],
  "bloom-closed.png": [
    189,
    393
  ],
  "bloom-exploded.jpg": [
    2400,
    1500
  ],
  "plantform-panel.jpg": [
    1200,
    800
  ],
  "bloom-open.png": [
    567,
    367
  ],
  "scentopia-assembly.jpg": [
    1200,
    849
  ],
  "bloom-lakeside.jpg": [
    2826,
    1590
  ],
  "bloom-opening.png": [
    408,
    400
  ],
  "bloom-ring.jpg": [
    1982,
    1590
  ],
  "plantform-circuit.jpg": [
    1200,
    800
  ],
  "bloom-detached.png": [
    679,
    367
  ],
  "scentopia-fit.jpg": [
    1200,
    674
  ]
};
  const choices = {parts: 0, sites: 0};
  const two = i => String(i + 1).padStart(2, "0");
  function page(project, lang, asset) {
    const T = (en, zh) => lang === "zh" ? zh : en;
    const src = (url, title) => `<a class="ref" href="${url}" target="_blank" rel="noopener noreferrer">${title} <span aria-hidden="true">↗</span></a>`;
    const img = (file, alt, caption = "", cls = "") => `<figure class="plate ${cls}"><img src="assets/${file}" width="${sizes[file][0]}" height="${sizes[file][1]}" alt="${alt}" loading="lazy" decoding="async">${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
    const prose = (...lines) => lines.map(line=>`<p>${line}</p>`).join("");
    const row = (left, right, cls="") => `<div class="pair ${cls}">${left}${right}</div>`;
    const copy = (title,...lines)=> `<div class="study-copy"><h3>${title}</h3>${prose(...lines)}</div>`;
    const notes = (name, body)=> `<div class="study-note"><h3>${name}</h3><div>${prose(body)}</div></div>`;
    const chapters = [];
    function chapter(id, label, title, body, dark=false) {
      chapters.push({id,label,title,body,dark});
    }
    function explore(group, file, alt, items) {
      const selected = choices[group];
      return `<div class="explorer ${group}" data-explorer="${group}">
        <div class="atlas" role="group" aria-label="${alt}">
          <img src="assets/${file}" alt="${alt}" loading="lazy" decoding="async">
          ${items.map(([title,desc,x,y],i)=>`<button type="button" class="mark ${i<5?'west':'east'}" style="--x:${x}%;--y:${y}%" aria-label="${two(i)} ${title}" aria-pressed="${i===selected}" aria-controls="${group}-note-${i}"><b>${two(i)}</b><span>${title}</span></button>`).join("")}
        </div>
        <div class="readout">
          <div aria-live="polite" aria-atomic="true">${items.map(([title,desc],i)=>`<div id="${group}-note-${i}" ${i===selected?"":"hidden"}><h3><span>${two(i)} / ${String(items.length).padStart(2,"0")}</span> ${title}</h3><p>${desc}</p></div>`).join("")}</div>
          <div class="stepper">${[-1,1].map(step=>`<button type="button" data-step="${step}" aria-label="${step<0?T("Previous detail","上一项"):T("Next detail","下一项")}">${step<0?"←":"→"}</button>`).join("")}</div>
        </div></div>`;
    }

    if (project.id==="bloom") {
      const kits = src("https://happycamper.jp/_ct/17600169/p3","Happy Camper · 2023");
      const survey = src("https://prtimes.jp/main/html/rd/p/000000001.000098523.html","NAGOMI · 2022");
      const report = src("https://dsource.in/dcontent/idc-archive/collection/view-pdf.php?file=doc%2Fidc-vasa-padmanabham-p2-report.pdf#page=16","V. Padmanabham · IDC, IIT Bombay");
      const barData = [[T("Battery life","续航"),9],[T("Durability","耐用性"),8],[T("Weight","重量"),7],[T("Brightness","亮度"),4],[T("Hanging or holding","悬挂或手持"),4]];
      chapter("camp","Research|场景调研","Who keeps the light?|有人离开餐桌，灯留给谁？",
        img("bloom-lakeside.jpg",T("A camper takes a petal towards the tent while lights remain at the table.","一名露营者手持灯瓣，帐篷里和餐桌上仍有灯光。"),T("One light for the tent, one on the path and two at the table.","帐篷里一片，路上一片。桌边留下另一片和中央灯柱。"))+
        row(copy(T("One campsite, several destinations","同一个营地，几处同时用光"),
          T("Dinner is over. Someone heads back to the tent to read while the others clear the table. If the only lantern goes with them, everyone else stops what they’re doing.","晚饭后，有人想回帐篷看书，其他人还在收拾餐具。如果他带走唯一的灯，桌边的人就得先放下手里的事。"),
          T("I looked at six packing lists from three camping families. Each included three to six lights. That gave me a brief for BLOOM. Pack one object, then let people take the light they need.","我翻看了三个家庭分享的六份露营装备清单，每份都有三至六盏灯。于是我给自己定了一个目标，出发时只拿一盏，到营地后每个人都能带走一部分光。"),
          kits),
          `<div class="stat"><strong>25.6%</strong><p>${T("of 1,011 frequent campers in a Japanese survey picked lanterns as gear they’d like to have extras of. Each could choose up to three items.","在一项日本网络调查中，1,011 名每年露营至少 20 次的受访者最多可选三类想多备的装备。约四分之一的人选了露营灯。")}</p>${survey}</div>`)+
        `<details class="research-fold"><summary>${T("What else do campers worry about?","除了灯的数量，露营者还在意什么？")}</summary>${row(
          `<div class="chart">${barData.map(([name,n])=>`<div><span>${name}</span><i style="--fill:${n/11*100}%"></i><b>${n} / 11</b></div>`).join("")}</div>`,
          copy(T("The cost of splitting a light","分灯也有代价"),T("In a separate 11-response questionnaire about longer trips, nine people flagged battery life and seven mentioned weight. Each petal needs its own cell, so I chose a common charging base. A fair test would compare packed weight and runtime with separate lamps.","另一份关于长时间露营照明的问卷收到了 11 份回答，9 人提到续航，7 人在意重量。每片灯瓣都需要电池，我把充电功能集中到底座。下一步需要用独立营灯作对照，实测整套重量和单瓣续航。"),T("Multiple selections. One additional “all of the above” selection is kept separate.","此题可多选，另有一份“以上全部”的选择未拆分到各项。"),report))}</details>`);
      const other = src("https://www.coleman.com/what-to-do-when-power-goes-out.html","Coleman Quad Pro");
      const comparisons = [
        ["BALMUDA The Lantern","https://us.balmuda.com/products/balmuda-the-lantern",T("One dial changes brightness and color temperature.","用一个旋钮调节亮度和色温。")],
        ["BioLite AlpenGlow 500","https://www.bioliteenergy.com/products/alpenglow-500",T("One side can light a task without illuminating the other.","可单独点亮一侧，只照亮手边的区域。")],
        ["FLEXTAIL EVO LANTERN","https://www.flextail.com/products/evo-lantern",T("A telescoping pole and adjustable head change the reach of the light.","伸缩灯杆和可调灯头改变照明范围。")],
        ["Coleman Quad Pro","https://www.coleman.com/what-to-do-when-power-goes-out.html",T("Four panels lift away while the base keeps shining.","四块灯板可单独取下，底座继续照明。")]
      ];
      const forms = [["closed","Closed","收拢"],["opening","Opening","旋开"],["open","Open","展开"],["detached","Detached","取下"]];
      chapter("form","Form study|形态推演","Three petals, one cylinder|三片灯瓣，一个圆筒",
        row(copy(T("What if the shade came apart?","灯罩能不能拆下来当灯用？"),
          T("The ¤ already has four removable panels and a base that stays lit. I wanted the detachable lights to do one more job. When packed, they would form the entire shade.","¤ 的四块灯板都能取走，底座也能继续发光。我想让可拆的部分再承担一个功能。灯瓣合起来时，本身就是完整的灯罩。").replace("¤",other)),
          copy(T("A curve to hold, a flat end to stand on","弧面贴合手掌，平底方便立放"),T("I divided the outer wall into three 120° arcs. Each curved diffuser fits the palm. A flat end lets a reader stand it beside a sleeping bag and turn pages with both hands.","我把圆筒沿周向等分成三个 120° 的弧面。弯曲的灯瓣便于握在手里，平整的底端让它可以立在睡袋旁，腾出双手翻书。")))+
        `<details class="research-fold"><summary>${T("Compare four approaches to camp lighting","四款露营灯，四种用光方式")}</summary><div class="compare-list">${comparisons.map(([name,url,text])=>`<div><span>${src(url,name)}</span><p>${text}</p></div>`).join("")}</div></details>`+
        `<div class="motion">${forms.map(([file,en,zh],i)=>img("bloom-"+file+".png",T(en,zh),two(i)+"   /   "+T(en,zh))).join("")}</div>`+
        row(img("bloom-handheld.jpg",T("Unfolded lantern hanging from the recessed carrying ring","通过折叠提环悬挂的展开状态")),
        copy(T("A single twist","旋转一次，三瓣同开"),T("Watching a flower open gave me the motion. Turning the base rotates a cam that raises a slider. Three links move the petals outward together.","花瓣从花心向外舒展，给了我展开动作的灵感。转动底座时，凸轮顶起滑块，三根连杆随之将灯瓣一起推开。"),T("Hung above the table, the petals direct light out across the campsite while the central column lights the surface below.","把灯悬在餐桌上方，倾斜的灯瓣将光洒向四周，中央灯柱则照亮下方的桌面。")),"align"));
      const parts = [
        ["Central column","中央灯柱","The column stays on the base and keeps lighting the table after all three petals leave.","中央灯柱固定在底座上。即使三片灯瓣全被取走，桌面也还有光。"],
        ["Detachable petal","可拆卸灯瓣","Each petal carries its own light source and battery so it can travel between the table, tent and trail.","每片灯瓣都有独立光源和电池，可以从桌边带去帐篷里或带在路上。"],
        ["Silicone cover","硅胶护罩","Three openings in the flexible cover give the hinges room to pivot as the petals open.","柔性护罩留出三个开口，让铰链在灯瓣展开时有足够的转动空间。"],
        ["Charging dock","磁吸充电座","Magnets guide the petal into position. Spring contacts carry power once the two surfaces meet.","磁铁引导灯瓣归位，接触面贴合后，弹簧触点为灯瓣充电。"],
        ["Rotary cam","旋转凸轮","A turn of the base raises the cam follower and moves all three links together. Turn it back to close.","转动底座，凸轮带动滑块和三根连杆。反向旋转，三片灯瓣便会同时收拢。"],
        ["Inner chassis","铝合金内骨架","The curved aluminum spine gives each petal its shape and carries the champagne anodized finish.","弧形铝合金骨架支撑灯瓣，表面采用香槟金色阳极氧化处理。"],
        ["Curved diffuser","弧形扩散罩","Opal polycarbonate softens the LEDs and forms one third of the closed lantern’s outer wall.","乳白色聚碳酸酯将光线柔化。合拢后，每一片扩散罩都构成外壁的三分之一。"],
        ["LED strips","LED 灯带","Three strips spread the light across the width of each curved diffuser.","每片灯瓣内布置三条灯带，让光覆盖整个弧形扩散面。"],
        ["Battery bay","电池仓","A rechargeable cell sits inside the petal, keeping it powered away from the dock.","电池仓容纳可充电电芯，灯瓣离开底座后仍可独立照明。"],
        ["Folding ring","折叠提环","The ring pivots out for carrying or hanging and folds into the base so the lantern sits flat.","提起金属环即可手提或悬挂。收回底部凹槽时，灯具能平稳放在桌面上。"]
      ].map(([en,zh,a,b],i)=>[T(en,zh),T(a,b),i<5?24.9:74.5,(284+i%5*92)*.605/6]);
      chapter("assembly","Construction|内部结构","Inside BLOOM|拆开 BLOOM",
        `<p class="hint">${T("Select a numbered part to see how it works.","选择图中的编号，查看各个部件的作用。")}</p>`+
        explore("parts","bloom-exploded.jpg",T("Exploded view of the three lighting modules, column and twist base","三片灯瓣、中央灯柱与旋转底座的结构爆炸图"),parts),true);
      chapter("details","Finish & storage|材质与收纳","Back to the table|从手中回到桌上",
        row(img("bloom-ring.jpg",T("The base with ring folded flat","提环折入凹槽后的底部"),T("The ring folds flush beside the USB-C port.","提环嵌入底部凹槽，侧面保留 USB-C 充电口。")),
          img("bloom-finishes.jpg",T("Four finishes for the aluminum housing","四种颜色的铝合金外壳"),T("Four anodized finishes with the same opal diffuser.","四种阳极氧化铝配色，搭配同一种乳白色扩散罩。")),"plates")+
        notes(T("Packing up","收营"),T("Set the petals back on the base. Magnets line up the charging contacts, and a reverse twist closes the three arcs around the column. The last thing to go in the bag is one cylinder.","把灯瓣放回底座，磁铁引导充电触点对齐。反向转动底座，三片弧面重新包住中央灯柱。收进包里的，依旧是一个圆筒。")));
    }

    if (project.id==="scentopia") {
      chapter("wear","Wearable research|佩戴研究","Why the neck?|为什么戴在颈间？",
        row(copy(T("Close to the nose, clear of the face","靠近鼻子，给头部留出空间"),
          T("I wanted to know whether a person could tell when a scent arrived and which side it came from. A room diffuser fills a shared space. For this experiment I needed to deliver a short pulse to one person.","我想知道，人能否察觉气味出现的时机，又能否分辨它来自哪一侧。室内扩香会影响整个房间，而这个实验需要在指定时刻，让一个人闻到一阵短促的香气。"),
          T("I compared an OVR attachment on a VR headset with the Aroma Shooter Wearable. A headset brings the outlet close to the nose, but ties it to the display. A neckband could rest on the shoulders through both meditation and a film.","我比较了安装在 VR 头显上的 OVR 和挂颈式 Aroma Shooter Wearable。前者让出雾口靠近鼻子，却依赖头显支撑。把重量移到肩上，无论是闭眼冥想还是看影片，都可以戴着同一台装置。")),
          img("scentopia-fit.jpg",T("Side study of the neckband on the upper chest","颈环在肩部和前胸的侧面佩戴研究"),T("The shoulders carry the weight and the head stays free to turn.","肩部支撑颈环，头部可以自由转动。")),"align")+
        row(img("scentopia-teardown.jpg",T("The open housing of a Monster Boomerang speaker","拆开的 Monster Boomerang 挂颈音箱"),T("Monster Boomerang · teardown","Monster Boomerang · 拆机记录")),
          copy(T("A clue inside a speaker","从一副挂颈音箱里找到线索"),
          T("I took apart a neckband speaker. Its lower shell held the electronics, the middle layer supported the drivers and a cover snapped on top. That stack gave me a way to separate the emitters from the control board along a narrow curved body.","我拆开一副挂颈音箱，发现电路收在底壳，中层固定扬声器，顶盖通过卡扣闭合。借鉴这种分层方式，我把雾化器和控制板分开放进狭窄的弧形壳体。"),
          T("Flexible silicone joints let the two arms spread to fit the wearer. Three outlets sit on each side, leaving the face uncovered.","柔性硅胶连接件让颈环两臂可以向外张开，贴合不同的肩颈轮廓。左右各三个出雾口，脸部没有遮挡。")),"teardown align"));
      chapter("trigger","Electronics|电子原型","From a frame to a scent|让气味跟上画面",
        row(img("scentopia-c4.png",T("Three outlets on each arm of the curved neckband","弧形颈环左右两侧各有三个喷口"),T("Six outlets along the curve.","沿弧面排列的六个出雾口。")),
          img("scentopia-assembly.jpg",T("Exploded assembly of Scentopia","气味装置分层装配图"),T("Control board, emitters and split housing.","控制板、雾化器与分层外壳。")),"plates")+
        row(copy(T("Choose a scent","手动选香"),T("I built a phone interface so a wearer could select a channel. An ESP32-S2 Mini controls the ultrasonic atomizer, which turns a small amount of liquid into mist.","我做了一个手机控制界面，佩戴者可以自己选择气味。ESP32-S2 Mini 控制相应通道的超声波雾化器，将少量香液转化成细雾。")),
        copy(T("Cue a scene","用影片触发"),T("For the video test, I marked a strawberry shot in Max/MSP. At that cue the computer signaled the microcontroller to release the matching scent. The prototype used fixed outlets.","观影测试中，我在 Max/MSP 里标出草莓出现的画面。影片播放到这里，电脑就向微控制器发送信号，固定喷口随即释放草莓香气。"))),true);
      chapter("pilot","Pilot study|试戴与访谈","What did four wearers notice?|四位试戴者闻到了什么？",
        row(img("scentopia-pilot.jpg",T("Prototype, phone control, meditation and video tests","手机控制、原型试戴、冥想和观看视频的测试记录"),T("The white prototype used for the sessions.","白色功能原型与实际试戴记录。")),
          `<div class="study-copy"><p class="report-intro">${T("Each participant tried both activities and described what they noticed in an interview.","四位参与者都完成了两项任务，随后在访谈中描述各自的感受。")}</p>
          ${notes(T("3 min · Meditation","3 分钟 · 冥想"),T("With their eyes closed, participants noticed a delay between hearing the device release mist and smelling it. The delay varied between releases.","闭眼冥想时，有人注意到，从听到装置启动到闻见气味之间有一段时间差，而且每次长短不同。"))}
          ${notes(T("2 min · Video","2 分钟 · 观影"),T("The strawberry image drew attention to the screen. Participants described smelling the scent without a clear sense of where it came from.","看视频时，注意力集中在画面上。参与者闻得到香气，却没有察觉到明确的方向。"))}</div>`,"align")+
        notes(T("What I would change","下一轮实验"),T("All four wearers detected scent. To test direction separately, I would mask the sound of the atomizer, improve the seals between reservoirs and compare left and right releases in random order. A gyroscope and geared outlets remain a design proposal.","四人都闻到了香气。下一步，我会遮蔽雾化器的启动声、改善储液仓密封，再随机从左右两侧释放气味，单独测试方向辨别。陀螺仪配合齿轮调节喷口朝向的方案仍待验证。"))+
        notes(T("Recognition","获奖记录"),T("International Design Awards · Silver   /   Core77 Design Awards · Student Notable","国际设计大奖 · 银奖　/　Core77 设计奖 · 学生组 Notable")));
    }

    if (project.id==="plantform") {
      const paper = src("https://doi.org/10.1016/j.landurbplan.2019.103651","Cheung & Jim · Landscape and Urban Planning, 2019");
      chapter("climate","Microclimate research|微气候调研","Can one sensor represent a park?|一座公园，只测一个点够吗？",
        row(copy(T("From a park average to a planting bed","从全园平均值到一处花坛"),
          T("A bed beside a paved path and another under tree cover might be only a short walk apart. A park-wide weather reading gives a gardener little help in deciding which bed to visit first.","步道边和树荫下的两处花坛，可能只隔几十步。养护人员想知道今天该先去哪里巡查，一个代表全园的气温读数很难回答这个问题。"),
          T("I looked at a Hong Kong study that paired 100 fixed sensors across 14 urban parks with the ground cover around each site. That suggested a practical rule. Every reading should travel with a description of its surroundings.","一项香港研究在 14 座城市公园设置了 100 个固定监测点，把气温和测点周边的地表覆盖放在一起分析。这给了我一个布点原则，每条读数都要带上周围环境的信息。"),paper),
          `<div class="stat"><strong>0.4 °C</strong><p>${T("The model predicted this drop in mean daytime air temperature if tree cover within 20 metres increased by 50%. The estimated nighttime drop was 0.2 °C.","研究模型预测，在测点周围 20 米内，树木覆盖增加 50% 时，白天平均气温可下降 0.4 °C，夜间可下降 0.2 °C。")}</p><small>${T("Model estimate based on the 2018 Hong Kong field study.","数据来自香港 2018 年夏季的研究模型，图中未使用 Plantform 原型读数。")}</small></div>`));
      const sites=[
        [T("Under the canopy","树荫下"),T("Record when the canopy shades the bed. Compare it with a similar planting in the open at the same time of day.","记录树冠遮住花坛的时段，与开阔处种植相近植物的花坛同步测量。"),35.2,53.3],
        [T("In the open","开阔处"),T("Use an exposed bed as the reference. Match the mounting height and sampling interval at all three sites.","选择日照充足的花坛作为参照，三个点保持相同的安装高度和采样间隔。"),65.7,49.6],
        [T("Along the path","步道旁"),T("Note the distance to paving and compare readings during busy and quiet periods. A difference would warrant a closer visit.","记录花坛距铺装路面的距离，对照人流高峰和低峰的读数。若出现持续差异，再去现场查明原因。"),71.1,65.2]
      ];
      chapter("sites","Site plan|布点设想","Three places to compare|三处花坛的对照方案",
        `<p class="hint">${T("Choose a number to explore the proposed sites. I installed one physical prototype.","点击编号查看布点依据。图中为三点对照设想，实际试装了一台原型。")}</p>`+
        explore("sites","plantform-plan.jpg",T("Garden plan with proposed shaded, open and pathside sites","公园平面图和树荫、开阔地、步道旁的三个拟议测点"),sites));
      chapter("housing","Enclosure|外壳设计","A rain shield in a seed pod|从蒴果的弧顶到防雨外壳",
        row(img("plantform-study.jpg",T("A poppy pod beside the housing and a cutaway model","罂粟蒴果、外壳模型和剖视图"),T("Poppy pod, enclosure and internal layout.","罂粟蒴果、外壳和内部布局。")),
          copy(T("Shelter the sensor, keep the air moving","挡住雨水，留出空气流通的空间"),T("A sensor needs contact with the surrounding air, but rain can reach an exposed opening. I borrowed the overhanging crown of a poppy pod. Its curve guides water past the recessed openings below.","传感器需要接触周围空气，直接露在外面又容易淋雨。我借用了罂粟蒴果顶部向外伸展的弧面，让雨水沿外沿流走，避开下方凹槽里的传感器。"),T("I split the body into two halves so the control board, battery and radio could be reached during assembly and wiring checks.","我把壳体分成两半，打开后就能接触控制板、电池和无线模块，便于装配时检查接线。")),"align"),true);
      chapter("field","Field prototype|现场试装","One node in the ground|把第一台原型装进花坛",
        row(img("plantform-circuit.jpg",T("A wired sensor board in one half of the enclosure","放进半边外壳的电路板和传感器接线"),T("Checking the wiring before closing the shell.","合壳前检查传感器和无线模块的接线。")),
        img("plantform-panel.jpg",T("A solar panel mounted below the sensor node","安装在节点下方的太阳能板"),T("Checking the position of the node and solar panel.","现场检查传感器节点和太阳能板的位置。")),"plates")+
        row(copy(T("What I built","原型实现"),T("I wired a wireless node with an nRF24L01 radio and mounted it with a solar panel in a planting bed. The installation let me check the physical fit, cable routing and position of the panel relative to the foliage.","我给节点接上 nRF24L01 无线模块，连同太阳能板一起装进花坛。现场试装让我能检查固定方式、走线和太阳能板与枝叶的相对位置。")),
        copy(T("What the map could do","地图如何帮助巡查"),T("The proposed map would pair environmental readings with visitor counts. Staff could flag beds showing unusual changes and check them in person. Visitors could follow a route to compare conditions in different parts of the garden.","设想中的地图会叠加环境读数和访客流量。养护人员可以先标出变化异常的花坛，再到现场核实。游客也能沿着一条路线，对比园内不同区域的生长条件。"))));
    }

    const title = str=>str.split("|")[lang==="zh"?1:0];
    const facts = [[T("Role","职责"), project.role[lang]], [T("Project","项目类型"),project.type[lang]], [T("Tools","工具"),project.tools]];
    return `<article class="study study-${project.id}" id="case-study">
      <header class="study-cover shell">
        <div><p class="eyebrow">${project.tags[lang]} · ${project.year}</p><h1>${project.title[lang]}</h1>
          <p class="standfirst">${project.subtitle[lang]}</p>
          <dl>${facts.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
        </div><figure><img src="${asset(project.cover)}" alt="${project.coverAlt[lang]}" fetchpriority="high"></figure>
      </header>
      <nav class="shell contents" aria-label="${T("Case study chapters","项目章节")}">${chapters.map(({id,label},i)=>`<a href="#${id}"><span>${two(i)}</span>${title(label)}</a>`).join("")}</nav>
      ${chapters.map(({id,label,title:heading,body,dark},i)=>`<section class="study-block${dark?' on-dark':''}" id="${id}">
        <div class="shell"><p class="eyebrow${dark?' inverse':''}">${two(i)} / ${title(label)}</p>
        <h2>${title(heading)}</h2>${body}</div></section>`).join("")}
    </article>`;
  }

  function bind(root) {
    root.querySelectorAll("[data-explorer]").forEach(wrap=>{
      const key = wrap.dataset.explorer;
      const marks = [...wrap.querySelectorAll(".mark")];
      const notes = [...wrap.querySelectorAll(".readout [id]")];
      function choose(i) {
        const selected = (i+marks.length)%marks.length;
        choices[key] = selected;
        marks.forEach((btn,j)=>{
          btn.setAttribute("aria-pressed",String(j===selected));
          notes[j].hidden = j!==selected;
        });
      }
      marks.forEach((btn,i)=>btn.addEventListener("click",()=>choose(i)));
      wrap.querySelectorAll("[data-step]").forEach(btn=>btn.addEventListener("click",()=>choose(choices[key]+Number(btn.dataset.step))));
    });
  }
  return {page, bind, includes: id=>["bloom","scentopia","plantform"].includes(id)};
})();

