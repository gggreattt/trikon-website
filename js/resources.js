// Add a subject: ["Name", "Textbook", [["Link label", "https://..."], ...]]
// Add your society's notes as another link, for example ["TRIKON notes", "https://drive.google.com/..."]
(()=>{
const O='https://ocw.mit.edu/courses/';
const S=[
["Engineering Mathematics (Fourier series, vector calculus)","B. S. Grewal, Higher Engineering Mathematics",[["MIT multivariable calculus",O+"18-02sc-multivariable-calculus-fall-2010/"]]],
["Calculus","Thomas’ Calculus",[["MIT single variable calculus",O+"18-01sc-single-variable-calculus-fall-2010/"]]],
["Linear Algebra and Applied Linear Algebra","Lipschutz and Lipson, Schaum’s Outline",[["MIT 18.06 Linear Algebra",O+"18-06-linear-algebra-spring-2010/"]]],
["Probability and Statistics","Gupta and Kapoor, Fundamentals of Mathematical Statistics",[["MIT probability and statistics",O+"18-05-introduction-to-probability-and-statistics-spring-2022/"]]],
["Discrete Mathematics","Kenneth Rosen, Discrete Mathematics and Its Applications",[["MIT mathematics for computer science",O+"6-042j-mathematics-for-computer-science-fall-2010/"]]],
["Differential Equations","George Simmons, Differential Equations",[["MIT differential equations",O+"18-03sc-differential-equations-fall-2011/"]]],
["Digital Logic Design","R. P. Jain, Modern Digital Electronics",[["MIT computation structures",O+"6-004-computation-structures-spring-2017/"]]],
["Database Management Systems","Silberschatz, Korth and Sudarshan",[["Slides from the authors","https://db-book.com/"]]]];
const box=document.getElementById('res'),add=(tag,text,to)=>{const e=document.createElement(tag);e.textContent=text;to.append(e);return e};
S.forEach(([n,b,l])=>{const c=add('article','',box);add('h3',n,c);add('p','Book: '+b,c);[...l,["NPTEL courses","https://nptel.ac.in/courses"]].forEach(([t,u])=>{const a=add('a',t+' ↗',add('p','',c));a.href=u;a.target='_blank';a.rel='noopener'})});
document.getElementById('find').oninput=e=>{const q=e.target.value.toLowerCase();[...box.children].forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q))};
})();
