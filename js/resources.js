// Add a subject: ["Name", "Textbook", [["Link label", "https://..."], ...]]
// Add your society's notes as another link, for example ["TRIKON notes", "https://drive.google.com/..."]
(()=>{
const O='https://ocw.mit.edu/courses/';
const S=[
["Mathematics I and II (calculus, matrices)","Thomas’ Calculus",[["MIT single variable calculus",O+"18-01sc-single-variable-calculus-fall-2010/"]]],
["Engineering Mathematics (Fourier series, vector calculus)","B. S. Grewal, Higher Engineering Mathematics",[["MIT multivariable calculus",O+"18-02sc-multivariable-calculus-fall-2010/"]]],
["Linear Algebra and Applied Linear Algebra","Lipschutz and Lipson, Schaum’s Outline",[["MIT linear algebra",O+"18-06-linear-algebra-spring-2010/"]]],
["Probability and Statistics","Gupta and Kapoor, Fundamentals of Mathematical Statistics",[["MIT probability and statistics",O+"18-05-introduction-to-probability-and-statistics-spring-2022/"]]],
["Discrete Mathematics","Kenneth Rosen, Discrete Mathematics and Its Applications",[["MIT mathematics for computer science",O+"6-042j-mathematics-for-computer-science-fall-2010/"]]],
["Differential Equations","George Simmons, Differential Equations",[["MIT differential equations",O+"18-03sc-differential-equations-fall-2011/"]]],
["Partial Differential Equations","Ian Sneddon, Elements of Partial Differential Equations",[["MIT partial differential equations",O+"18-152-introduction-to-partial-differential-equations-fall-2011/"]]],
["Real Analysis","Bartle and Sherbert, Introduction to Real Analysis",[["MIT real analysis",O+"18-100a-real-analysis-fall-2020/"]]],
["Complex Analysis","Brown and Churchill, Complex Variables and Applications",[["MIT complex variables",O+"18-04-complex-variables-with-applications-spring-2018/"]]],
["Abstract Algebra (groups, rings, fields)","Joseph Gallian, Contemporary Abstract Algebra",[["MIT modern algebra",O+"18-703-modern-algebra-spring-2013/"]]],
["Number Theory","David Burton, Elementary Number Theory",[["MIT theory of numbers",O+"18-781-theory-of-numbers-spring-2012/"]]],
["Numerical Analysis","Jain, Iyengar and Jain, Numerical Methods",[["MIT numerical analysis",O+"18-330-introduction-to-numerical-analysis-spring-2012/"]]],
["Optimization and Operations Research","Hamdy Taha, Operations Research",[["MIT optimization methods",O+"15-053-optimization-methods-in-management-science-spring-2013/"]]],
["Stochastic Processes and Queuing","Sheldon Ross, Introduction to Probability Models",[["MIT discrete stochastic processes",O+"6-262-discrete-stochastic-processes-spring-2011/"]]],
["Combinatorics and Graph Theory","Douglas West, Introduction to Graph Theory",[["MIT graph theory and combinatorics",O+"18-217-graph-theory-and-additive-combinatorics-fall-2019/"]]],
["Topology and Geometry","James Munkres, Topology",[["MIT topology",O+"18-901-introduction-to-topology-fall-2004/"]]]];
const box=document.getElementById('res'),add=(tag,text,to)=>{const e=document.createElement(tag);e.textContent=text;to.append(e);return e};
S.forEach(([n,b,l])=>{const c=add('article','',box);add('h3',n,c);add('p','Book: '+b,c);[...l,["NPTEL courses","https://nptel.ac.in/courses"]].forEach(([t,u])=>{const a=add('a',t+' ↗',add('p','',c));a.href=u;a.target='_blank';a.rel='noopener'})});
document.getElementById('find').oninput=e=>{const q=e.target.value.toLowerCase();[...box.children].forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q))};
})();
