import React from 'react';

const members = [
  {
    name: "Abdul Latheef",
    image: "https://media.raihsuite.com/RS0002/web/members/abdullatheef.jpg",
    position: "Iqbal stores, Iqbal Homeneeds",
    company: "Iqbal Homeneeds",
    socials: [
      { icon: "envelope", link: "mailto:iqbalstorespandikkad@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/15yZ8ksPWG/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/latheef_muttupara?igsh=MXBncDhkcWc3eGJhYg==" }
    ]
  },
  {
    name: "Abdul Navas MK",
    image: "https://media.raihsuite.com/RS0002/web/members/Navas.jpg",
    position: "Assistant Engineer, KSEB",
    company: "Kerala State Electrical Board LTD",
    socials: [
      { icon: "envelope", link: "mailto:mohammedabdulnavas@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/mohammed.a.navas?mibextid=ZbWKwL" },
      { icon: "instagram", link: "https://www.instagram.com/mohammed.a.navas?igsh=YzljYTk1ODg3Zg==" }
    ]
  },
  {
    name: "Abdul Nazar M",
    image: "https://media.raihsuite.com/RS0002/web/members/Nasar Punchiri.png",
    position: "Managing Director",
    company: "NEW PUNCHIRI,MAMOMEE & RAIHAAN PARDHAAS",
    socials: [
      { icon: "envelope", link: "mailto:nasarpunchiri@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/19xj6gFn43/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/nazarpunchiri?igsh=NWt4b2xyejFpc3Nk&utm_source=qr" }
    ]
  },
  {
    name: "Abdul Shareef PT",
    image: "https://media.raihsuite.com/RS0002/web/members/abdulshareefpt.jpg",
    position: "Bank employee",
    socials: [
      { icon: "envelope", link: "mailto:sareefpt@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/176yyPiijj/" },
      { icon: "instagram", link: "https://www.instagram.com/p_t_velluvangad?igsh=c2EwMHp3Y2RkZm1q" }
    ]
  },
  {
    name: "Adv.Shadiya Tharayil",
    image: "https://media.raihsuite.com/RS0002/web/members/advshadiyatharayil.jpg",
    position: "Corporate Lawyer,Trade Mark Attorney",
    company: "Lead and Leap Business Advisors",
    socials: [
      { icon: "envelope", link: "mailto:advshadiyatharayil@leadandleap.com" },
      { icon: "globe", link: "https://www.leadandleap.com/" },
      { icon: "instagram", link: "https://www.instagram.com/adv.shadiyatharayil?igsh=cW5wYzQ0NTlwcXd3&utm_source=qr" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/advocate-shadiya-tharayil-5b209327a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" }
    ]
  },
  {
    name: "Ajay Raghavan",
    image: "https://media.raihsuite.com/RS0002/web/members/ajayragavan.jpg",
    position: "Polyclinic, Senior Consultant in Physiotherapy",
    company: "Aisha Multi-speciality Clinic Pandikkad",
    socials: [
      { icon: "envelope", link: "mailto:arn789@gmail.com" },
      { icon: "globe", link: "https://www.ajaysphysiotherapycentre.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/18YVAshpwp/" },
      { icon: "instagram", link: "https://www.instagram.com/ajayraghavan789" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/ajay-raghavan-67617729" }
    ]
  },
  {
    name: "Ameer Babu K",
    image: "https://media.raihsuite.com/RS0002/web/members/ameerbabukameer.JPG",
    position: "Assistant Professor, JCI National Trainer, CIGI Senior RP, TCI Facilitator",
    company: "Free land Trainer",
    socials: [
      { icon: "envelope", link: "mailto:ameerkollarthodi123@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1ZFrVq1Arq/" },
      { icon: "instagram", link: "https://www.instagram.com/ameerbabu.k?igsh=MWpqcHZqNjY1cjgwMQ==" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/ameer-babu-k-b11a40207?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" }
    ]
  },
  {
    name: "Anvar Sadique NV",
    image: "https://media.raihsuite.com/RS0002/web/members/anwarmashsir.jpg",
    position: "Teacher",
    socials: [
      { icon: "envelope", link: "mailto:unitedmlt@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/AnvarSadique.NV/" },
      { icon: "instagram", link: "https://www.instagram.com/anvar_sadique_nv/" }
    ]
  },
  {
    name: "Anwarsha Ali C",
    image: "https://media.raihsuite.com/RS0002/web/members/AnwarSha.jpg",
    position: "Practising Chartered Accountant",
    socials: [
      { icon: "envelope", link: "mailto:caanwarsac@gmail.com" },
      { icon: "globe", link: "https://www.caaassociates.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/15XiV6Cama/" },
      { icon: "instagram", link: "https://www.instagram.com/anwarshac/profilecard/?igsh=Ymx4a3dyb2w3Z3Rs" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/anwarsha-ali-2604a0157?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" }
    ]
  },
  {
    name: "Ashraf VP",
    image: "https://media.raihsuite.com/RS0002/web/members/ashrafvp.jpg",
    position: "Hi-tech Farming Solutions",
    company: "Hi-tech Farming Solution",
    socials: [
      { icon: "envelope", link: "mailto:ashrafmedola@gmail.com" },
      { icon: "instagram", link: "https://www.instagram.com/ashrafmedola" }
    ]
  },
  {
    name: "Aswin Krishna P",
    image: "https://media.raihsuite.com/RS0002/web/members/aswinkrishnap.jpg",
    position: "Banking, Teacher",
    socials: [
      { icon: "envelope", link: "mailto:Karanavarcuh@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/16cGCpx6Vo/" },
      { icon: "instagram", link: "https://www.instagram.com/nihilistically_poetic?igsh=eWd0OHJsZGs1dGR1" }
    ]
  },
  {
    name: "Baburaj C",
    image: "https://media.raihsuite.com/RS0002/web/members/baburajc.jpeg",
    position: "Internet & Cable tv Provider",
    company: "Dolby Vision",
    socials: [
      { icon: "envelope", link: "mailto:babudolbypkd@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/19F9dDu9gF/" },
      { icon: "instagram", link: "https://www.instagram.com/babudolby?igsh=MXQyN2luZmszbHduMQ==" }
    ]
  },
  {
    name: "Balaji V",
    image: "https://media.raihsuite.com/RS0002/web/members/balajiv.jpg",
    position: "Marketing-Area Business Manager in Serum Institute of India(Pharmaceutical company)",
    socials: [
      { icon: "envelope", link: "mailto:balajivnair@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1CEhEyvDAN/" }
    ]
  },
  {
    name: "Basheer RF",
    image: "https://media.raihsuite.com/RS0002/web/members/BasheerRF.JPG",
    position: "RF CAMERAS Pre Owned Camera Store Perinthalmanna",
    company: "RF Cameras",
    socials: [
      { icon: "envelope", link: "mailto:basheervapanu@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/18r73UiRof/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/rf_cameras?igsh=Y2h1eGZ0YmwwMWNh&utm_source=qr" },
      { icon: "youtube", link: "https://youtube.com/@rfcameras?si=xIQQT7DZ1bnI_WMD" }
    ]
  },
  {
    name: "Dr. Anees PK",
    image: "https://media.raihsuite.com/RS0002/web/members/aneespkorg.jpeg",
    position: "",
    socials: []
  },
  {
    name: "Dr. Firos Khan",
    image: "https://media.raihsuite.com/RS0002/web/members/firoskhan.jpg",
    position: "Doctor, Senior consultant in Palliative Medicine",
    company: "Firos Medical Center",
    socials: [
      { icon: "facebook", link: "https://www.facebook.com/share/1BpR653Jzt/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/melethilfiroskhan?igsh=MWF6bWl1dXNnMGFkeg%3D%3D&utm_source=qr" },
      { icon: "youtube", link: "https://youtube.com/@drfiroskhan?si=6PuX04Nt7diJHU-n" }
    ]
  },
  {
    name: "Dr. Hurais Muhammed",
    image: "https://media.raihsuite.com/RS0002/web/members/hurais.jpeg",
    position: "Managing Director",
    company: "NOOR EYE CLINIC & OPTICALS",
    socials: [
      { icon: "envelope", link: "mailto:ekhuru@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1DqAxqR1aK/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/hurais_mohammed?igsh=cmtpaW9mOWpha3l1&utm_source=qr" }
    ]
  },
  {
    name: "Dr. PA Noushad",
    image: "https://media.raihsuite.com/RS0002/web/members/noshadh.jpeg",
    position: "Doctor,Senior Consultant",
    company: "SHIFA Homeopathic clinic",
    socials: [
      { icon: "envelope", link: "mailto:noushaddrpandikkad@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1AVtFoQJ6S/?mibextid=qi2Omg" },
      { icon: "instagram", link: "https://www.instagram.com/dr_noushad_pa?igsh=MWUzbXVhMXU5MXpoNA==" }
    ]
  },
  {
    name: "Dr. Rasheed EK",
    image: "https://media.raihsuite.com/RS0002/web/members/raheedh.jpeg",
    position: "Teacher",
    company: "HSST POLITICAL SCIENCE",
    socials: [
      { icon: "envelope", link: "mailto:drrasheedpolitics@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/14K4yM7WiGt/" },
      { icon: "instagram", link: "https://www.instagram.com/rasheede.k?igsh=NXB6cHNnMGYyNm84" }
    ]
  },
  {
    name: "Dr. Siyad KA",
    image: "https://media.raihsuite.com/RS0002/web/members/drsiyadka.jpeg",
    position: "Paediatrician, Managing Director",
    company: "PKM Hospital, Pandikkad Chairman, The Springs International School",
    socials: [
      { icon: "envelope", link: "mailto:drsiyadka@gmail.com" }
    ]
  },
  {
    name: "Dr. Safeer Iqbal",
    image: "https://media.raihsuite.com/RS0002/web/members/safeeriqbaldr.jpg",
    position: "Chief Consultant At Dr.IQBAL‘S Homeopathic Speciality Clinic",
    company: "Dr.Iqbal's Homeopathic Speciality Clinic",
    socials: [
      { icon: "envelope", link: "mailto:driqbalhomeopathy@gmail.com" },
      { icon: "instagram", link: "https://www.instagram.com/dr.iqbalshomeopathyclinic?igsh=Nm95azc3b2dxd254&utm_source=qr" },
      { icon: "youtube", link: "https://youtube.com/@docoachwellness?si=vUtu-WAK8wn3wMUU" }
    ]
  },
  {
    name: "Fahis T",
    image: "https://media.raihsuite.com/RS0002/web/members/fayis.jpeg",
    position: "Managing Director",
    company: "Light Zone Light Shope",
    socials: [
      { icon: "envelope", link: "mailto:fahisfahi7@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1Ccwvy4fV4/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/fahisthrasseri?igsh=MTNqdjVoMDczNGQ1cg==" }
    ]
  },
  {
    name: "Faslu Rahman T",
    image: "https://media.raihsuite.com/RS0002/web/members/rinoos.jpg",
    position: "Managing Director",
    company: "Rinoos Hardware",
    socials: [
      { icon: "envelope", link: "mailto:faslurahmant3@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1KxCRQDQFg/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/fr.creationz?igsh=OGVyZTF1ZWtqdmo4&utm_source=qr" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/faslu-rahman-934a7780/" }
    ]
  },
  {
    name: "Favas Raheem",
    image: "https://media.raihsuite.com/RS0002/web/members/favasraheem.jpg",
    position: "Travel consultant",
    company: "Flyspot Tours & Travals",
    socials: [
      { icon: "envelope", link: "mailto:favaskerala16@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/16AtgAM9zA/" },
      { icon: "instagram", link: "https://www.instagram.com/favas__raheem?igsh=aWE4OW9xOTRxbjBp&utm_source=ig_contact_invite" },
      { icon: "linkedin", link: "https://in.linkedin.com/" }
    ]
  },
  {
    name: "Habeeb Rahman VTS",
    image: "https://media.raihsuite.com/RS0002/web/members/habeebvts.jpg",
    position: "Managing Director",
    company: "VTS MALL",
    socials: [
      { icon: "envelope", link: "mailto:hrvts916@gmail.com" },
      { icon: "globe", link: "https://www.vtsmall.in" },
      { icon: "facebook", link: "https://www.facebook.com/habeebrahmanvts" },
      { icon: "instagram", link: "https://www.instagram.com/habeebrahmanvts/" },
      { icon: "youtube", link: "https://youtube.com/@habeebvts2413?si=bmL7NjhExs3zIcN9" },
      { icon: "linkedin", link: "https://in.linkedin.com/in/habeeb-rahman-t-43a35b367" }
    ]
  },
  {
    name: "Hashim Muneeb T",
    image: "https://media.raihsuite.com/RS0002/web/members/HashimMuneebT.JPG",
    position: "Office Admin, Najath EMS",
    company: "VTS HyperMarket",
    socials: [
      { icon: "envelope", link: "mailto:hashim.muneeb@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1ADkzm6Dtj/" },
      { icon: "instagram", link: "https://www.instagram.com/hashi_hmt?igsh=MWZsaG9jeXU0YmhqNw==" }
    ]
  },
  {
    name: "Haris Babu A",
    image: "https://media.raihsuite.com/RS0002/web/members/hasirbabua.jpg",
    position: "Managing Director",
    company: "Paneuroston Llp",
    socials: [
      { icon: "facebook", link: "https://www.facebook.com/share/15t1R1UA3i/?mibextid=qi2Omg" },
      { icon: "instagram", link: "https://www.instagram.com/haris.babu.79069?igsh=cWl5a3ZwcTE0d3J6" },
      { icon: "youtube", link: "https://youtube.com/@hariseuro9394?si=T2-KZF3Vhe8S6lhf" }
    ]
  },
  {
    name: "Jayarajan",
    image: "https://media.raihsuite.com/RS0002/web/members/jayarajan.jpeg",
    position: "Retired from health services as a State level office",
    socials: [
      { icon: "envelope", link: "mailto:jayarajanmp001@gmail.com" }
    ]
  },
  {
    name: "Jayadas V",
    image: "https://media.raihsuite.com/RS0002/web/members/jayadhas.jpeg",
    position: "EDUPRENEUR",
    company: "Skill Board Education",
    socials: [
      { icon: "envelope", link: "mailto:btcjayadas@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/19zBLhAqF5/?mibextid=wwXIfr" }
    ]
  },
  {
    name: "Johny T",
    image: "https://media.raihsuite.com/RS0002/web/members/jhony.jpg",
    position: "Statistical assistant in Economic and Statistics department of Kerala, Taluk statistical office Perinthalmanna.",
    socials: [
      { icon: "envelope", link: "mailto:Johnytrainer2030@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/15j1DpTjLj/" },
      { icon: "instagram", link: "https://www.instagram.com/invites/contact/?igsh=1d8ghts1k0lli&utm_content=1ei7aqj" }
    ]
  },
  {
    name: "Minshadh",
    image: "https://media.raihsuite.com/RS0002/web/members/minshadhorg.jpg",
    position: "trainer",
    socials: [
      { icon: "envelope", link: "mailto:minshadvlgd@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/14xX2xU3iW/" },
      { icon: "instagram", link: "https://www.instagram.com/minshadvk" },
      { icon: "youtube", link: "https://youtube.com/@minshad_ei?si=1eV7_PT_THEE4kAT" }
    ]
  },
  {
    name: "Mohammed Azhar P",
    image: "https://media.raihsuite.com/RS0002/web/members/MohammedAzharP.JPG",
    position: "Architect, Entrepreneur",
    socials: [
      { icon: "envelope", link: "mailto:azharmpm@gmail.com" },
      { icon: "globe", link: "http://dadarchitects.com/" },
      { icon: "facebook", link: "https://www.facebook.com/share/1J3rusCUMA/" },
      { icon: "instagram", link: "https://www.instagram.com/rising_falcon?igsh=MWV4YWpwcHdiamNmbQ==" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/azhar-mohammed-9739891b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" }
    ]
  },
  {
    name: "Mohammed Mujeeb",
    image: "https://media.raihsuite.com/RS0002/web/members/Mujeeb Domino.jpg",
    position: "Costume Designer, Stylist",
    company: "Domino Tailors",
    socials: [
      { icon: "envelope", link: "mailto:dominotailorpkd@gmail.com" },
      { icon: "globe", link: "http://dominotailors.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/16HJqLU44G/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/mujeeb_domino" },
      { icon: "youtube", link: "https://youtube.com/@dominotailors6550?si=ywU7ATdB1I-6G0OU" }
    ]
  },
  {
    name: "Mohammed Shameem K",
    image: "https://media.raihsuite.com/RS0002/web/members/MohammedShameemK.JPG",
    position: "Accountant",
    socials: [
      { icon: "envelope", link: "mailto:shihabbabukmh1234@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/14DYJb2JvFT/" },
      { icon: "instagram", link: "https://www.instagram.com/shameem__k_pandikkad/profilecard/?igsh=Zjh2cGhpbWlvOG12" }
    ]
  },
  {
    name: "Mubark Ihsan T",
    image: "https://media.raihsuite.com/RS0002/web/members/vtsmubarak.jpg",
    position: "Managing Partner",
    company: "VTS MALL",
    socials: [
      { icon: "envelope", link: "mailto:mubarakihsan@gmail.com" },
      { icon: "globe", link: "http://www.vtsmall.in" },
      { icon: "facebook", link: "https://www.facebook.com/share/16Pgm5Xuzi/" },
      { icon: "instagram", link: "https://www.instagram.com/mubarak_ihsan_vts?igsh=bTd1MnJ1Ym1mNndi" },
      { icon: "youtube", link: "https://youtube.com/@mubarakihsan8367?si=fsvokmEhDEMvWhP1" }
    ]
  },
  {
    name: "Ahammed Nazir",
    image: "https://media.raihsuite.com/RS0002/web/members/AhammedNazir.JPG",
    position: "Owner of PK Constructions & Builders",
    socials: [
      { icon: "envelope", link: "mailto:ahammednazir927@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/naseer.mangod" },
      { icon: "instagram", link: "https://www.instagram.com/ahmadnaseer9351" }
    ]
  },
  {
    name: "Praveen M",
    image: "https://media.raihsuite.com/RS0002/web/members/PraveenM.JPG",
    position: "Cmd, Nezde Energy Planet",
    company: "Nezde Energy Planet",
    socials: [
      { icon: "envelope", link: "mailto:praveenprabhakar4@gmail.com" },
      { icon: "globe", link: "http://www.nezdepower.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/15QjBoPtab/" },
      { icon: "instagram", link: "https://www.instagram.com/praveenprabhakar_poonthanam_?igsh=MWIxNmVja3hjY3J0eQ==" },
      { icon: "youtube", link: "https://youtube.com/@praveenprabhakaran4838?si=-pKTlZgiiBf-3EAt" },
      { icon: "linkedin", link: "https://in.linkedin.com/" }
    ]
  },
  {
    name: "Remya T",
    image: "https://media.raihsuite.com/RS0002/web/members/remyat.jpg",
    position: "Teacher",
    socials: [
      { icon: "envelope", link: "mailto:ra1005191@gmail.com" }
    ]
  },
  {
    name: "Rasheed K",
    image: "https://media.raihsuite.com/RS0002/web/members/rasheedhkmhkm.JPG",
    position: "Farmer",
    socials: [
      { icon: "envelope", link: "mailto:rasheedkmh1234@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/17C1FxVU8U/" }
    ]
  },
  {
    name: "Riyas P",
    image: "https://media.raihsuite.com/RS0002/web/members/riyaspriya.jpeg",
    position: "Security Systems, Automations",
    company: "Logic Systems",
    socials: [
      { icon: "envelope", link: "mailto:riyasp88@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/15gCGmyXt3/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/logicsystems.llc?igsh=dDgzeXp2ODhkNXgz&utm_source=qr" },
      { icon: "youtube", link: "https://youtube.com/@riyasp88?si=8ja0F2TFodxHZI8N" }
    ]
  },
  {
    name: "Savad MM",
    image: "https://media.raihsuite.com/RS0002/web/members/savadmm.jpg",
    position: "Graphic Designer Adv Agency",
    company: "Dzone Ads Pandikkad",
    socials: [
      { icon: "envelope", link: "mailto:savad.vgad@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1BFeoXPuwE/" },
      { icon: "instagram", link: "https://www.instagram.com/savad_velluvangad?igsh=a3pkYTl1NDFzcnFj" }
    ]
  },
  {
    name: "Sajudheen EPM",
    image: "https://media.raihsuite.com/RS0002/web/members/sajuepmkaraya.jpg",
    position: "business",
    company: "EPM Saw Mill",
    socials: [
      { icon: "envelope", link: "mailto:epm.saju@jgmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1Dde9YD3VZ/" },
      { icon: "instagram", link: "https://www.instagram.com/epmsaju?igsh=NWpmZnE2cHU5MHRj" }
    ]
  },
  {
    name: "Sakkeerudheen K",
    image: "https://media.raihsuite.com/RS0002/web/members/sajjeerudheenk.jpg",
    position: "Construction Work",
    socials: [
      { icon: "envelope", link: "mailto:dheennet2011@gmail.com" },
      { icon: "youtube", link: "https://youtube.com/@yeskin2014?si=PqW72qJgxVdV5b1N" }
    ]
  },
  {
    name: "Santhosh Kumar P",
    image: "https://media.raihsuite.com/RS0002/web/members/SanthoshKumarP.JPG",
    position: "Assistant District Industries Officer",
    company: "Dept of Industries & Commerce (Govt of Kerala)",
    socials: [
      { icon: "envelope", link: "mailto:puthanpurakkal@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/12Mo4vssLXZ/" },
      { icon: "instagram", link: "https://www.instagram.com/santhoshputhanpurakkal?igsh=emVqNzQ0M2ZscjZn" },
      { icon: "youtube", link: "https://www.youtube.com/@santhoshkumar-up4zo" }
    ]
  },
  {
    name: "Satheesh Kumar O",
    image: "https://media.raihsuite.com/RS0002/web/members/aaa.jpeg",
    position: "Steel FABRICATOR",
    company: "United Engineering Works",
    socials: [
      { icon: "envelope", link: "mailto:unitedmlt@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1CQZ6GwfzN/" },
      { icon: "instagram", link: "https://www.instagram.com/unitedmlt?igsh=MXZxbWpkOTU2aHpybw==" }
    ]
  },
  {
    name: "Shamsudheen VP",
    image: "https://media.raihsuite.com/RS0002/web/members/Shihabudheenkkk.JPG",
    position: "Assistant Professor, HOD",
    company: "MEA Engineering College",
    socials: [
      { icon: "envelope", link: "mailto:shamsuvpmea@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1AfgBwwNHu/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/shamsudheenbinmuhammed?igsh=aXpkMWM1dzUyOWpk&utm_source=qr" }
    ]
  },
  {
    name: "Shameem PH",
    image: "https://media.raihsuite.com/RS0002/web/members/shameemph.jpg",
    position: "",
    socials: []
  },
  {
    name: "Shibu K",
    image: "https://media.raihsuite.com/RS0002/web/members/Shibuk.JPG",
    position: "",
    socials: []
  },
  {
    name: "Shibu VP",
    image: "https://media.raihsuite.com/RS0002/web/members/shibubazeac.jpg",
    position: "Founder & CEO",
    company: "Baze Academy",
    socials: [
      { icon: "envelope", link: "mailto:aimshibu93@gmail.com" },
      { icon: "globe", link: "http://bazeacademy.com/" },
      { icon: "facebook", link: "https://www.facebook.com/share/1Ewih64tak" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/shibu-vallikkaparamba-a313a2183" }
    ]
  },
  {
    name: "Shihabudheen k",
    image: "https://media.raihsuite.com/RS0002/web/members/Shihabudheenk.JPG",
    position: "Farming",
    socials: [
      { icon: "envelope", link: "mailto:shihabbabukmh1234@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1AipoAjEpm/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/babukmh?igsh=bWR2bHoxc2xsOXp0&utm_source=qr" }
    ]
  },
  {
    name: "Sirajuddin Abdulla",
    image: "https://media.raihsuite.com/RS0002/web/members/sirajudheenabdulla.jpg",
    position: "Procurement, Inventory, Warehouse Dept. Head",
    socials: [
      { icon: "envelope", link: "mailto:razeen2008@gmail.com@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/razeen2008?mibextid=ZbWKwL" },
      { icon: "instagram", link: "https://www.instagram.com/sirajuddinabdulla?igsh=MW85bGE2eHpka2dkcg==" },
      { icon: "youtube", link: "https://youtube.com/@healingbyraneemsiraj1416?si=RtZo5SYr5N_KKZFJ" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/abdulla-sirajuddin-78641911?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" }
    ]
  },
  {
    name: "Sirajudheen K",
    image: "https://media.raihsuite.com/RS0002/web/members/sirajraihsoft.JPG",
    position: "Software Development",
    company: "Raihsoft Technologies",
    socials: [
      { icon: "envelope", link: "mailto:contact@raihsoft.com" },
      { icon: "globe", link: "http://www.raihsoft.com" },
      { icon: "facebook", link: "https://www.facebook.com/sirajkaraya" },
      { icon: "instagram", link: "https://www.instagram.com/siraj_kark/" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/sirajudheenk/" }
    ]
  },
  {
    name: "Subair Mohammed P",
    image: "https://media.raihsuite.com/RS0002/web/members/subairmohammed.jpg",
    position: "HOD, Department of Mechanical Engineering",
    company: "SSM Polytechnic College, Tirur",
    socials: [
      { icon: "envelope", link: "mailto:subairssm@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/share/1BVt6ruaf2/?mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/subair_p_mohammed?igsh=MTZsMGdzbHVhN2NucQ%3D%3D&utm_source=qr" },
      { icon: "youtube", link: "https://youtube.com/@psmotive751?si=7sgmDUDnqYfMgWKV" },
      { icon: "linkedin", link: "https://www.linkedin.com/in/subair-p-mohammed-381ab255?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" }
    ]
  },
  {
    name: "Swafvanul Hakeem K",
    image: "https://media.raihsuite.com/RS0002/web/members/swafvanulhakeem.jpg",
    position: "Teacher, Tax Practitioner",
    company: "Sk associates-Tax practitioners",
    socials: [
      { icon: "envelope", link: "mailto:safvankalarikkal@gmail.com" },
      { icon: "facebook", link: "https://www.facebook.com/swafvanul.hakeem?mibextid=ZbWKwL" },
      { icon: "instagram", link: "https://www.instagram.com/sk_swafvan?igsh=NHNhZHkybjl5cjRx" },
      { icon: "youtube", link: "https://youtube.com/@swafvansk?si=XUTcGsxrh4qJBfvn" }
    ]
  },
  {
    name: "Yoosaf AP",
    image: "https://media.raihsuite.com/RS0002/web/members/yoosaf.jpeg",
    position: "Managing Director",
    company: "Greens Insurance Marketing",
    socials: [
      { icon: "envelope", link: "mailto:greens.yoosaf@gmail.com" },
      { icon: "globe", link: "http://greensimf.com" },
      { icon: "facebook", link: "https://www.facebook.com/profile.php?id=100063806899086&mibextid=wwXIfr" },
      { icon: "instagram", link: "https://www.instagram.com/greens_insurance?" },
      { icon: "youtube", link: "https://youtu.be/G0tmP6ePkNk?si=3tRmf0Z3KCYtp1I6" }
    ]
  }
];
function Members() {
  return (
    <>
      <title>Team Ikigai Members | Active Community & Professionals</title>
      <meta name="description" content="Meet the active members of Team Ikigai Pandikkad. Our community comprises professionals, entrepreneurs, educators, and volunteers working together for social impact." />

      {/* Inner Banner */}
      <div className="breadcumb-area-members">
        <div className="breadcrumb-overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-content">
                <h1>Our Team</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ao-team-cloumns-wrap p-t120">
        <div className="container">
          <div className="ao-team-column-section">
            <div className="row">
              {members.map((member, index) => (
                <div key={index} className="col-lg-3 col-md-6 col-sm-6 m-b30">
                  <div className="ao-team-column-bx">
                    <div className="ao-team-media">
                      <img src={member.image} alt={`Profile photo of ${member.name}`} loading="lazy" />
                    </div>
                    <div className="ao-team-info">
                      <h3 className="ao-team-name truncate-text">{member.name}</h3>
                      {member.position && (
                        <span className="ao-team-position truncate-text d-block mb-1">{member.position}</span>
                      )}
                      {member.company && (
                        <span className="ao-team-company d-block mb-3" style={{ fontSize: '14px', fontWeight: '400', color: '#666' }}>
                          {member.company}
                        </span>
                      )}
                      <ul className="ao-team-social">
                        {member.socials.map((social, sIndex) => (
                          <li key={sIndex}>
                            <a href={social.link} target="_blank" rel="noopener noreferrer" aria-label={`${social.icon.charAt(0).toUpperCase() + social.icon.slice(1)} profile of ${member.name}`}>
                              <i className={`fa fa-${social.icon}`}></i>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Members;
