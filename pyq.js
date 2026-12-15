const library=[
{exam:"Group IV",year:"2025",subject:"General Studies",title:"Group IV — General Studies",desc:"Starter card for the Group IV General Studies paper.",href:"papers/group4-2025-general-studies.pdf"},
{exam:"Group IV",year:"2025",subject:"General Tamil",title:"Group IV — General Tamil",desc:"Starter card for the Group IV General Tamil paper.",href:"papers/group4-2025-general-tamil.pdf"},
{exam:"Group II",year:"2024",subject:"General Studies",title:"Group II — Preliminary",desc:"Starter card for Group II preliminary practice.",href:"papers/group2-2024-prelims.pdf"},
{exam:"Group IIA",year:"2024",subject:"General Studies",title:"Group IIA — Main",desc:"Starter card for Group IIA main paper.",href:"papers/group2a-2024-main.pdf"},
{exam:"Group I",year:"2023",subject:"General Studies",title:"Group I — Preliminary",desc:"Starter card for Group I preliminary practice.",href:"papers/group1-2023-prelims.pdf"},
{exam:"Group IV",year:"2023",subject:"Aptitude",title:"Group IV — Aptitude & Mental Ability",desc:"Starter card for aptitude revision and practice.",href:"papers/group4-2023-aptitude.pdf"},
{exam:"VAO",year:"2022",subject:"General Studies",title:"VAO — General Studies",desc:"Starter card for VAO practice resources.",href:"papers/vao-2022-general-studies.pdf"},
{exam:"Group IV",year:"2022",subject:"History",title:"Group IV — History",desc:"Starter card for history topic-wise PYQs.",href:"papers/group4-2022-history.pdf"},
{exam:"Group II",year:"2021",subject:"Polity",title:"Group II — Polity",desc:"Starter card for polity topic-wise PYQs.",href:"papers/group2-2021-polity.pdf"},
{exam:"Group IV",year:"2020",subject:"Geography",title:"Group IV — Geography",desc:"Starter card for geography topic-wise PYQs.",href:"papers/group4-2020-geography.pdf"},
{exam:"Group IV",year:"2019",subject:"Science",title:"Group IV — General Science",desc:"Starter card for science topic-wise PYQs.",href:"papers/group4-2019-science.pdf"},
{exam:"Group IV",year:"2018",subject:"General Tamil",title:"Group IV — General Tamil",desc:"Starter card for older General Tamil practice.",href:"papers/group4-2018-general-tamil.pdf"}
];
const search=document.getElementById("pyqSearch"),exam=document.getElementById("examFilter"),year=document.getElementById("yearFilter"),subject=document.getElementById("subjectFilter"),grid=document.getElementById("pyqGrid"),count=document.getElementById("resultCount");
function render(){
 const q=(search.value||"").trim().toLowerCase();
 const data=library.filter(item=>(!exam.value||item.exam===exam.value)&&(!year.value||item.year===year.value)&&(!subject.value||item.subject===subject.value)&&(!q||[item.exam,item.year,item.subject,item.title,item.desc].join(" ").toLowerCase().includes(q)));
 count.textContent=`Showing ${data.length} of ${library.length} starter question sets`;
 grid.innerHTML=data.length?data.map(item=>`<article class="pyq-card"><div class="pyq-tags"><span>${item.exam}</span><span>${item.year}</span><span>${item.subject}</span></div><h3>${item.title}</h3><p>${item.desc}</p><div class="card-bottom"><small style="color:#65738b">PDF resource placeholder</small><a class="btn btn-blue" href="${item.href}" onclick="return confirm('This is a placeholder link. Add the PDF file to the papers folder in your GitHub repository first. Continue?')">Add PDF ↗</a></div></article>`).join(""):`<div class="empty-state">No matching PYQ cards. Try changing the filters.</div>`;
}
[search,exam,year,subject].forEach(el=>el.addEventListener("input",render));
const params=new URLSearchParams(location.search);if(params.get("exam"))exam.value=params.get("exam");if(params.get("subject"))subject.value=params.get("subject");render();