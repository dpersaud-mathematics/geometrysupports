/* Anchor chart content. Runs inside index.html (uses the site's drawing helpers). */
(function(){
const F=(svgHtml,w)=>`<div class="ac-fig" style="${w?`width:${w}px`:''}">${svgHtml}</div>`;
const G=t=>{const g=GLOSSARY().find(x=>x[0]===t);return g&&g[2]?g[2]():'';};
const D=k=>DIAGRAMS[k]();
const CXF=id=>cxStepSvg(id,cxData(id).steps.length);
const b=(t)=>`<span class="ac-bl">${t}</span>`,r=(t)=>`<span class="ac-rd">${t}</span>`,g=(t)=>`<span class="ac-gr">${t}</span>`;
const ST=list=>`<ol class="ac-steps">${list.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const EX=(label,lines)=>`<div class="ac-ex"><div class="ac-exl">${label}</div>${lines.map(l=>`<div class="ac-m">${l}</div>`).join('')}</div>`;
const B=(title,body,o={})=>`<section class="ac-box${o.cls?' '+o.cls:''}" style="${o.flex?`flex:${o.flex}`:''}"><h2>${title}</h2>${o.fig?`<div class="ac-bx2"><div class="ac-bxf">${o.fig}</div><div class="ac-bxt">${body}</div></div>`:body}</section>`;
const R=(...x)=>`<div class="ac-row">${x.join('')}</div>`;
const TIP=(l,t)=>`<div class="ac-tip"><b>${l}</b><span>${t}</span></div>`;
const TBL=(head,rows)=>`<table class="ac-t"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(rw=>`<tr>${rw.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C=(unit,id,code,title,sub,body)=>({unit,id,code,title,sub,body});
const ol=t=>`<span class="ac-ov">${t}</span>`;
window.CHARTS=[
/* ---------------- UNIT 0 ---------------- */
C('Unit 0','u0-1','U0 · T1','Lines, Segments & Rays','Name it by its endpoints and arrowheads',
 B('Three kinds of “straight”',TBL(['Name','Picture','Symbol','How to spot it'],[
   ['<b>Line</b>',F(G('Line'),170),`<span class="ac-m">${'<span class="ac-ar2">AB</span>'}</span>`,'Two arrowheads: it goes on forever in both directions.'],
   ['<b>Line segment</b>',F(G('Line segment'),170),`<span class="ac-m">${ol('AB')}</span>`,'Two endpoints: it stops on both ends.'],
   ['<b>Ray</b>',F(G('Ray'),170),`<span class="ac-m"><span class="ac-ar1">AB</span></span>`,'One endpoint and one arrowhead. Start the name at the endpoint.']]))+
 R(B('Segment Addition Postulate',`<p>If B is between A and C, the two parts add up to the whole.</p><p class="ac-big ac-m">${b('AB')} + ${b('BC')} = ${r('AC')}</p><p class="ac-sm">part + part = whole</p>`,{fig:F(D('segThumb'),220)}),
   B('Finding a missing piece',ST(['Label the diagram with what you are given.','Find what is missing: a part, or the whole?','Missing the <b>whole</b>? '+b('Add')+' the parts.','Missing a <b>part</b>? '+r('Subtract')+' from the whole.'])))+
 R(B('Examples',`<div class="ac-exs">${EX('Find the whole',['AB = 7, BC = 12','AC = 7 + 12 = 19'])}${EX('Find a part',['AC = 30, AB = 11','BC = 30 − 11 = 19'])}${EX('With algebra',['AB = 2x, BC = x + 4, AC = 25','2x + x + 4 = 25 → 3x = 21 → x = 7'])}</div>`))+
 TIP('NOTATION','A bar on top means a segment. No bar means the length (a number): AB = 5.')),
C('Unit 0','u0-2','U0 · T2','Midpoints & Congruence','A midpoint makes two equal halves',
 R(B('Definitions',`<p><b>Congruent (≅):</b> same size and shape. Congruent segments have equal lengths, shown with matching ${r('tick marks')}.</p><p><b>Midpoint:</b> the point that splits a segment into <b>two congruent halves</b>.</p><p class="ac-big ac-m">${ol('AM')} ≅ ${ol('MB')} &nbsp;→&nbsp; AM = MB</p>`,{fig:F(G('Midpoint'),230)}))+
 R(B('Setting up the equation',`<p><b>Given both halves?</b> Set them ${b('equal')}.</p><p class="ac-m">AM = MB</p><p><b>Given a half and the whole?</b> ${r('Double')} the half.</p><p class="ac-m">2 · AM = AB</p>`),
   B('Steps',ST(['Draw a diagram if there isn’t one. Mark the congruent halves.','Set up the equation using the definition of midpoint.','Solve for x.','Plug x back in to find the length asked for.'])))+
 R(B('Examples',`<div class="ac-exs">${EX('Both halves',['M is the midpoint of AB.','AM = 3x + 2, MB = 5x − 6','3x + 2 = 5x − 6 → 8 = 2x → x = 4','AM = 14, AB = 28'])}${EX('Half and whole',['M is the midpoint of AB.','AM = x + 5, AB = 4x − 2','2(x + 5) = 4x − 2 → 12 = 2x → x = 6','AB = 22'])}</div>`))+
 TIP('CHECK IT','Plug x into both halves. They should come out equal, and together they make the whole.')),
C('Unit 0','u0-3','U0 · T3','Naming & Classifying Angles','The vertex always goes in the middle',
 R(B('Naming an angle',`<p>Use three letters with the <b>${r('vertex in the middle')}</b>:</p><p class="ac-big ac-m">∠ABC or ∠CBA</p><p>Use one letter (∠B) only if just one angle is at that vertex. Numbers work too: ∠1.</p>`,{fig:F(D('angleThumb'),230)}))+
 B('Classify by measure',`<div class="ac-four">${[['Acute','less than 90°',25],['Right','exactly 90°',90],['Obtuse','between 90° and 180°',130],['Straight','exactly 180°',180]].map(([n,d,t])=>`<div>${F(angleSvg(t),180)}<b>${n}</b><span>${d}</span></div>`).join('')}</div>`)+
 R(B('Angle Addition Postulate',`<p>Two angles side by side add up to the bigger angle.</p><p class="ac-big ac-m">m∠ABD + m∠DBC = m∠ABC</p>`,{fig:F(G('Angle addition postulate'),210)}),
   B('Example',EX('Solve for x',['m∠ABD = 2x + 10, m∠DBC = 3x, m∠ABC = 85°','2x + 10 + 3x = 85 → 5x = 75 → x = 15','m∠ABD = 40°, m∠DBC = 45°'])))+
 TIP('REMEMBER','A right-angle box means 90°. A straight line means 180°. Use these to set up your equation.')),
C('Unit 0','u0-4','U0 · T4','Angle Relationships','Name the pair, then write the equation',
 B('The angle pairs',TBL(['Pair','Picture','Relationship','Equation'],[
   ['<b>Vertical angles</b>',F(G('Vertical angles'),150),'Across from each other in an X: '+b('congruent'),'<span class="ac-m">∠1 = ∠3</span>'],
   ['<b>Linear pair</b>',F(G('Linear pair'),150),'Side by side on a straight line','<span class="ac-m">∠1 + ∠2 = 180°</span>'],
   ['<b>Complementary</b>',F(G('Complementary angles'),150),'Add to a right angle','<span class="ac-m">∠1 + ∠2 = 90°</span>'],
   ['<b>Supplementary</b>',F(G('Supplementary angles'),150),'Add to a straight angle','<span class="ac-m">∠1 + ∠2 = 180°</span>']]))+
 R(B('Steps',ST(['Name the relationship.','Decide: '+b('equal')+', '+r('add to 90°')+', or '+r('add to 180°')+'?','Write and solve the equation.','Plug x back in to find each angle.'])),
   B('Examples',`${EX('Vertical angles',['4x + 5 = 6x − 15 → 20 = 2x → x = 10','Each angle = 45°'])}${EX('Linear pair',['(3x + 20) + (2x + 10) = 180 → x = 30'])}`))+
 TIP('MEMORY TRICK','C comes before S, and 90 comes before 180: Complementary = 90°, Supplementary = 180°.')),
/* ---------------- UNIT 1 ---------------- */
C('Unit 1','u1-1','U1 · T1','Copying & Enlarging Segments','Compass and straightedge only',
 R(B('Construction rules',`<p><b>Construct</b> means use only a <b>compass</b> and a <b>straightedge</b>. We never measure.</p><p>Show <b>all</b> arc marks and never erase them. They are your “show your work.”</p>`),B('The picture',F(CXF('copy-segment'),300)))+
 R(B('Copy a segment',ST(['Draw a reference line with a point A′ on it.','Open the compass to the length of the segment.','Keep that width. Put the point on A′ and swing an arc across the line.','Label where the arc crosses: B′. Now A′B′ ≅ AB.'])),
   B('Double a segment',ST(['Copy the segment once (A′ to B′).','Keep the same compass width.','Put the point on B′ and swing another arc farther along the line.','Label the new point. The whole segment is 2 × AB.'])))+
 R(B('Sum of two segments',`<p>To build AB + CD: copy AB on the line, then from the end of AB, copy CD in the same direction.</p>`,{fig:F(CXF('double-segment'),280)}))+
 TIP('LABEL IT','Use prime marks for the new points: A′, B′. The copy matches the original.')),
C('Unit 1','u1-2','U1 · T2','Constructing Triangles','Base first, then swing the legs',
 R(B('Copy a triangle',ST(['Draw a reference line.','Copy the <b>base</b> onto it and label the endpoints.','From one endpoint, swing an arc the length of one leg.','From the other endpoint, swing an arc the length of the other leg.','Connect both endpoints to where the arcs cross.']),{flex:1.2}),B('The picture',F(CXF('copy-triangle'),300)))+
 R(B('Equilateral triangle',`<p>Use the <b>same</b> compass width for all three sides (the base length).</p>`,{fig:F(CXF('equilateral'),200)}),
   B('Isosceles and scalene',`<p><b>Isosceles:</b> both legs use the same width.</p><p><b>Scalene:</b> three different widths.</p>`))+
 R(B('Enlarged triangles',`<p>Double (or triple) the <b>base</b> first. Then double (or triple) each leg and swing them from the new endpoints.</p><p>All three sides must be enlarged by the same amount.</p>`))+
 TIP('ARCS NOT CROSSING?','Make your arcs bigger! Swing them farther until they meet.')),
C('Unit 1','u1-3','U1 · T3','Constructing Angles','Two arcs, one width, then connect',
 R(B('Copy an angle',ST(['Draw a ray with endpoint B′.','Swing an arc across both sides of the original angle (same width, centered at B).','Swing the same arc from B′ across the ray.','Measure the opening between the two arc crossings on the original.','Use that opening from the crossing on your ray. Draw a ray through the new crossing.']),{flex:1.2}),B('The picture',F(CXF('copy-angle'),300)))+
 R(B('Enlarged angles',`<p>To double an angle, copy it once, then copy it again right next to the first one, sharing a side.</p>`),
   B('Labeling',`<p>Name the new angle with primes: ∠A′B′C′ ≅ ∠ABC. The vertex goes in the middle.</p>`))+
 TIP('SHOW YOUR WORK','Leave every arc. Your teacher checks the arcs to see the construction was done right.')),
C('Unit 1','u1-4','U1 · T4','Bisectors','Cut it into two equal parts',
 R(B('Perpendicular bisector',`${ST(['Open the compass to more than half the segment.','Swing an arc from each endpoint, above and below.','Connect the two crossings.'])}<p>It meets the segment at the <b>midpoint</b> and makes <b>right angles</b>.</p>`,{fig:F(CXF('perp-bisector'),220)}))+
 R(B('Angle bisector',`${ST(['From the vertex, swing an arc across both sides.','From each crossing, swing arcs that meet inside the angle.','Draw a ray from the vertex through that point.'])}<p>It splits the angle into <b>two congruent angles</b>.</p>`,{fig:F(CXF('angle-bisector'),220)}))+
 R(B('What you can conclude',TBL(['If you see…','Then…'],[['a perpendicular bisector of '+ol('AB'),'M is the midpoint, AM ≅ MB, and right angles are formed'],['a segment bisector','it goes through the midpoint: two congruent halves'],['an angle bisector of ∠ABC','∠ABD ≅ ∠DBC']])))+
 TIP('BISECT','“Bi” means two. To bisect is to cut into two equal parts.')),
C('Unit 1','u1-5','U1 · T5','Perpendicular Lines Through a Point','Perpendicular lines make four right angles',
 R(B('Point ON the line',ST(['From the point, swing arcs on both sides to make two marks on the line.','Open the compass wider. From each mark, swing arcs that cross above the line.','Connect the point to that crossing.']),{fig:F(CXF('perp-on-line'),210)}))+
 R(B('Point OFF the line',ST(['From the point, swing one arc that crosses the line twice.','From each crossing, swing arcs that meet on the other side of the line.','Connect the point to that crossing.']),{fig:F(CXF('perp-off-line'),210)}))+
 R(B('Construct a square',`<p>Build a right angle with a perpendicular, copy the side length along both sides, then close it up with two more copies.</p>`,{fig:F(CXF('square'),200)}))+
 TIP('LABEL IT','Mark the right angle with a box. Perpendicular lines always form four right angles.')),
/* ---------------- UNIT 2A ---------------- */
C('Unit 2A','u2a-1','U2 · T1','Parallel Lines Cut by a Transversal','Inside or outside? Same side or opposite?',
 R(B('The setup',`<p>Two <b>parallel lines</b> (arrows show they are parallel) cut by a <b>transversal</b> make 8 angles.</p><p><b>Interior:</b> between the parallel lines. <b>Exterior:</b> outside them.</p>`,{fig:F(G('Transversal'),230)}))+
 B('The angle pairs',TBL(['Pair','Picture','Where','Relationship','Trick'],[
   ['<b>Corresponding</b>',F(G('Corresponding angles'),130),'Same spot at each intersection',b('Congruent'),'F'],
   ['<b>Alternate interior</b>',F(G('Alternate interior angles'),130),'Between the lines, opposite sides',b('Congruent'),'Z'],
   ['<b>Alternate exterior</b>',F(G('Alternate exterior angles'),130),'Outside the lines, opposite sides',b('Congruent'),'—'],
   ['<b>Same-side interior</b>',F(G('Same-side interior angles'),130),'Between the lines, same side',r('Supplementary (180°)'),'C']]))+
 TIP('ONLY ONE ADDS','Same-side interior is the only pair that adds to 180°. The rest are congruent.')),
C('Unit 2A','u2a-2','U2 · T2','Algebra with Parallel Lines','Congruent or supplementary? Then solve',
 R(B('Steps',ST(['Name the angle pair.','Decide: '+b('congruent')+' (set them equal) or '+r('supplementary')+' (add to 180°)?','Write the equation and solve for x.','Plug x back in to find the angle.'])),
   B('Which equation?',TBL(['Pair','Equation'],[['Corresponding, alternate interior, alternate exterior, vertical',b('∠1 = ∠2')],['Same-side interior, linear pair',r('∠1 + ∠2 = 180°')]])))+
 R(B('Examples',`<div class="ac-exs">${EX('Alternate interior',['3x + 15 = 5x − 25','40 = 2x → x = 20','Each angle = 75°'])}${EX('Same-side interior',['(2x + 30) + (4x − 6) = 180','6x + 24 = 180 → x = 26'])}${EX('Two steps',['Use vertical angles first to move the angle,','then use the parallel-line pair.'])}</div>`))+
 R(B('The picture',F(D('parallelThumb'),260)))+
 TIP('MULTI-STEP','Can’t see a pair right away? Use vertical angles or a linear pair to get to a spot that makes one.')),
C('Unit 2A','u2a-3','U2 · T3','Constructing Parallel Lines','Copy the angle to make it parallel',
 R(B('Parallel line through a point',ST(['Draw a transversal through point P that crosses the line.','Copy the angle the transversal makes with the line, with its vertex at P.','Draw the line through P along the copied angle.']),{flex:1.2}),B('The picture',F(CXF('parallel'),300)))+
 R(B('Why it works',`<p>You made <b>corresponding angles congruent</b>. By the converse of the corresponding angles theorem, the lines are <b>parallel</b>.</p>`))+
 TIP('CONCLUDE','In your construction, the copied angles are corresponding angles, so they are congruent.')),
/* ---------------- UNIT 2B ---------------- */
C('Unit 2B','u2b-1','U2 · T4','Introduction to Proofs','Every statement needs a reason',
 R(B('A two-column proof',TBL(['Statements','Reasons'],[['1. What you know or figured out','1. Why it is true'],['2. …','2. a definition, postulate, property or theorem'],['Last: the Prove statement','Last: the reason it is true']])))+
 R(B('Steps',ST(['Read the <b>Given</b>. What vocabulary do you see?','Annotate the diagram: tick marks, arcs, right angles.','Whatever you marked is a <b>statement</b>. <b>Why</b> you marked it is the <b>reason</b>.','Can you conclude anything else? If yes, repeat. If no, write the Prove statement.'])),
   B('Common reasons',TBL(['If you see…','Reason'],[['the information in the problem','Given'],['a midpoint','Definition of midpoint'],['a bisector','Definition of (angle/segment) bisector'],['perpendicular lines','Definition of perpendicular'],['vertical angles','Vertical angles are congruent']])))+
 TIP('DEFINITION FIRST','Most first steps use a definition: what does the given word mean?')),
C('Unit 2B','u2b-2','U2 · T5','Proofs with Parallel Lines','Use parallel lines, or prove lines are parallel',
 R(B('Given parallel lines?',`<p>Use the theorems to get angles:</p><p class="ac-m">l ∥ m → corresponding / alternate interior / alternate exterior angles are ${b('congruent')}, same-side interior are ${r('supplementary')}.</p>`),
   B('Proving lines are parallel?',`<p>Use a <b>converse</b>:</p><p class="ac-m">corresponding (or alternate) angles congruent → lines are parallel.</p>`))+
 R(B('Example',TBL(['Statements','Reasons'],[['1. l ∥ m','1. Given'],['2. ∠1 ≅ ∠5','2. Corresponding angles are congruent'],['3. ∠5 ≅ ∠7','3. Vertical angles are congruent'],['4. ∠1 ≅ ∠7','4. Transitive (or substitution) property']]),{fig:F(D('parallelThumb'),220)}))+
 TIP('THEOREM OR CONVERSE?','Know the lines are parallel → theorem. Want to show they are parallel → converse.')),
C('Unit 2B','u2b-3','U2 · T6','Proofs with Segment Addition & Subtraction','Build the longer segments from the smaller ones',
 R(B('Key tools',TBL(['Tool','What it says'],[['Reflexive property','A segment is congruent to itself: '+ol('BC')+' ≅ '+ol('BC')],['Segment addition','AB + BC = AC'],['Addition property','Add equal amounts to equal things: still equal'],['Subtraction property','Subtract equal amounts: still equal'],['Substitution','Swap in something equal']])))+
 R(B('Overlapping segments',`<p>Given AB ≅ CD on a line A–B–C–D, prove AC ≅ BD:</p><p class="ac-m">AB + BC = BC + CD</p><p>BC is shared, so it is added to both sides (reflexive).</p>`,{fig:F(segDiagram(['A','B','C','D'],[30,120,210,300],{ticks:[[0,1],[2,1]]}),260)}))+
 R(B('Addition or subtraction?',`<p>Going from small pieces to bigger segments? ${b('Addition')}.</p><p>Going from big segments to smaller pieces? ${r('Subtraction')}.</p>`))+
 TIP('SHARED SEGMENT','Look for the middle piece both segments share. That is where the reflexive property comes in.')),
C('Unit 2B','u2b-4','U2 · T7','Proofs with Angle Addition & Subtraction','Build the bigger angles from the smaller ones',
 R(B('Key tools',TBL(['Tool','What it says'],[['Angle addition','m∠1 + m∠2 = m∠ABC'],['Reflexive property','∠2 ≅ ∠2 (a shared angle)'],['Perpendicular lines','form right angles'],['Right angles','All right angles are congruent'],['Addition / subtraction property','Add or subtract equal angles: still equal']])))+
 R(B('Example idea',`<p>Given ∠ABD ≅ ∠CBE, prove ∠ABC ≅ ∠DBE:</p><p class="ac-m">∠ABD − ∠CBD = ∠CBE − ∠CBD</p><p>∠CBD is shared (reflexive), so subtract it from both.</p>`,{fig:F(G('Angle addition postulate'),220)}))+
 TIP('PERPENDICULAR?','Perpendicular → right angles → all right angles are congruent. That is usually three steps in a row.')),
/* ---------------- UNIT 3A ---------------- */
C('Unit 3A','u3a-1','U3 · T1','Classifying Triangles','By sides and by angles',
 B('By sides',`<div class="ac-three">${[['Equilateral','3 congruent sides',TRI_TYPES.equilateral()],['Isosceles','at least 2 congruent sides',TRI_TYPES.isosceles()],['Scalene','no congruent sides',TRI_TYPES.scalene()]].map(([n,d,f])=>`<div>${F(f,190)}<b>${n}</b><span>${d}</span></div>`).join('')}</div>`)+
 B('By angles',`<div class="ac-three">${[['Acute','3 acute angles',TRI_TYPES.acute()],['Right','1 right angle',TRI_TYPES.right()],['Obtuse','1 obtuse angle',TRI_TYPES.obtuse()]].map(([n,d,f])=>`<div>${F(f,190)}<b>${n}</b><span>${d}</span></div>`).join('')}</div>`)+
 R(B('Sides and angles go together',`<p>The <b>${b('longest side')}</b> is across from the <b>${b('largest angle')}</b>.</p><p>The <b>${r('shortest side')}</b> is across from the <b>${r('smallest angle')}</b>.</p>`,{fig:F(G('Angle–side relationship'),200)}))+
 TIP('TWO NAMES','Every triangle gets one name from its sides and one from its angles: a right isosceles triangle.')),
C('Unit 3A','u3a-2','U3 · T2','Triangle Angle Sum','The three angles add to 180°',
 R(B('Triangle Angle Sum Theorem',`<p class="ac-big ac-m">m∠A + m∠B + m∠C = 180°</p><p>Know two angles? Subtract from 180° to find the third.</p>`,{fig:F(G('Triangle angle sum theorem'),220)}))+
 R(B('Filling in a diagram',ST(['Fill in vertical angles (they are congruent).','Fill in linear pairs (180° − the angle).','Find the third angle in each triangle (180°).','Repeat until you reach the angle you need.'])),
   B('Angles in a ratio',`${ST(['Multiply each part of the ratio by x.','Add them and set equal to 180.','Solve, then multiply back.'])}${EX('2 : 3 : 4',['2x + 3x + 4x = 180 → x = 20','Angles: 40°, 60°, 80°'])}`))+
 TIP('RIGHT TRIANGLE','The two acute angles of a right triangle add to 90°.')),
C('Unit 3A','u3a-3','U3 · T3','Exterior Angles of a Triangle','Exterior angle = sum of the two remote interior angles',
 R(B('Exterior Angle Theorem',`<p>An <b>exterior angle</b> is made by one side and the extension of another side.</p><p class="ac-big ac-m">${r('exterior')} = ${b('remote')} + ${b('remote')}</p><p>The <b>remote interior angles</b> are the two that do <b>not</b> touch the exterior angle.</p>`,{fig:F(exteriorPic(true),240)}))+
 R(B('Steps',ST(['Find and highlight the exterior angle.','Find the two remote (opposite) interior angles.','Write: remote + remote = exterior.','Solve, then plug x back in.','Need the angle next to it? 180° − exterior.'])),
   B('Example',EX('Solve for x',['Remote angles: x + 10 and 2x','Exterior angle: 115°','x + 10 + 2x = 115 → 3x = 105 → x = 35'])))+
 TIP('LINEAR PAIR','The exterior angle and the interior angle next to it make a straight line: they add to 180°.')),
C('Unit 3A','u3a-4','U3 · T4','Triangle Inequality Theorem','The two short sides must beat the long side',
 R(B('The theorem',`<p>The sum of any two sides must be <b>greater than</b> the third side.</p><p class="ac-big ac-m">${b('small')} + ${b('middle')} > ${r('largest')}</p>`,{fig:F(G('Triangle inequality theorem'),220)}))+
 R(B('Can these sides make a triangle?',ST(['List the three sides.','Add the two smallest.','Is the sum greater than the largest? Yes → triangle. No → not a triangle.','Equal is <b>not</b> enough!'])),
   B('Examples',`${EX('3, 4, 8',['3 + 4 = 7 < 8 → No'])}${EX('5, 7, 10',['5 + 7 = 12 > 10 → Yes'])}${EX('4, 6, 10',['4 + 6 = 10, not greater → No'])}`))+
 R(B('Range of the third side',`<p class="ac-big ac-m">difference < third side < sum</p>${EX('Sides 6 and 10',['10 − 6 < x < 10 + 6 → 4 < x < 16'])}`))+
 TIP('NOT EQUAL','If the two short sides add up to exactly the long side, they lie flat. No triangle!')),
C('Unit 3A','u3a-5','U3 · T5','Isosceles Triangles','Congruent sides ↔ congruent base angles',
 R(B('Parts',`<p><b>Legs:</b> the two congruent sides.</p><p><b>Base:</b> the third side.</p><p><b>Base angles:</b> the two angles touching the base.</p><p><b>Vertex angle:</b> the angle between the legs.</p>`,{fig:F(isoPic(),230)}))+
 R(B('Isosceles Triangle Theorem',`<p>If two <b>sides</b> are congruent, the angles opposite them (the base angles) are congruent.</p><p class="ac-sm"><b>Converse:</b> if two angles are congruent, the sides opposite them are congruent.</p>`),
   B('Finding angles',`${EX('Given the vertex angle',['vertex = 40°','base angle = (180 − 40) ÷ 2 = 70°'])}${EX('Given a base angle',['base = 65°','vertex = 180 − 65 − 65 = 50°'])}`))+
 R(B('Steps',ST(['Mark the congruent sides and the congruent base angles.','Write an equation: angle sum, straight angle, exterior angle, or base angles equal.','Solve for x and plug back in.'])))+
 TIP('EQUILATERAL','An equilateral triangle is also isosceles: every angle is 60°.')),
C('Unit 3A','u3a-6','U3 · T6','Triangles & Parallel Lines','Mix the parallel-line pairs with triangle facts',
 R(B('Your toolbox',TBL(['Tool','Rule'],[['Parallel lines','corresponding, alternate interior, alternate exterior ≅; same-side interior add to 180°'],['Triangle angle sum','3 angles add to 180°'],['Straight angle / linear pair','add to 180°'],['Vertical angles','congruent'],['Isosceles','congruent sides → congruent base angles'],['Exterior angle','= sum of remote interior angles']])))+
 R(B('Steps',ST(['Annotate the diagram with everything given.','See parallel lines? Look for F, Z and C shapes.','See congruent sides? Isosceles: base angles are congruent.','Use straight angles and triangle sums to keep filling in angles.']),{fig:F(D('parallelThumb'),210)}))+
 TIP('ONE ANGLE AT A TIME','Write every angle you find right on the diagram. Each one helps you find the next.')),
/* ---------------- UNIT 3B ---------------- */
C('Unit 3B','u3b-1','U3 · T7','Medians & Centroids','A median goes to a midpoint',
 R(B('Median',`<p>A segment from a <b>vertex</b> to the <b>midpoint</b> of the opposite side.</p><p>It cuts that side into two congruent halves.</p><p>The three medians meet at the <b>centroid</b>.</p>`,{fig:F(G('Median'),230)}))+
 R(B('Setting up the equation',`<p>Given <b>both parts</b> of the split side? Set them ${b('equal')}.</p><p>Given <b>a part and the whole</b>? ${r('Double')} the part: 2 · part = whole.</p>`),
   B('Example',EX('AD is a median of △ABC',['BD = 3x + 1, DC = 5x − 7','3x + 1 = 5x − 7 → x = 4','BC = 13 + 13 = 26'])))+
 R(B('Construct a centroid',`<p>Construct the perpendicular bisector of two sides to find their midpoints, then connect each midpoint to the opposite vertex.</p>`,{fig:F(CXF('centroid'),200)}))+
 TIP('MEDIAN = MIDPOINT','Both start with M. A median always lands on a midpoint.')),
C('Unit 3B','u3b-2','U3 · T8','Centroid Theorem','short : long : whole = 1 : 2 : 3',
 R(B('The theorem',`<p>The centroid splits each median into two parts. The part from the vertex is <b>twice</b> as long.</p><p class="ac-big ac-m">${b('short')} : ${r('long')} : whole = 1 : 2 : 3</p>`,{fig:F(G('Centroid theorem'),230)}))+
 R(B('Steps',ST(['Pick the median you are working with.','What are you given: the short part (1), the long part (2), or the whole (3)?','What are you looking for?','Set up a proportion and solve.'])),
   B('Examples',`${EX('Given the short part',['short = 5 → long = 10, whole = 15'])}${EX('Given the whole',['whole = 24 → short = 8, long = 16'])}${EX('With algebra',['long = 2(short): 4x + 2 = 2(x + 7) → x = 6'])}`))+
 TIP('WHICH PART?','The long part touches the vertex. The short part touches the midpoint.')),
C('Unit 3B','u3b-3','U3 · T9','Altitudes & Orthocenter','An altitude makes a right angle',
 R(B('Altitude',`<p>A segment from a <b>vertex</b> that is <b>perpendicular</b> to the opposite side (or its extension).</p><p>It forms <b>right angles</b>, so they measure 90°.</p><p>The three altitudes meet at the <b>orthocenter</b>.</p>`,{fig:F(G('Altitude'),230)}))+
 R(B('Using an altitude',TBL(['If…','Then…'],[[ol('BC')+' is an altitude','∠BCA and ∠BCD are right angles (90°)'],['a right angle is split','the two acute angles in each small right triangle are complementary (add to 90°)']])),
   B('Example',EX('BC is an altitude',['m∠BCA = 7x + 6','Right angle: 7x + 6 = 90','7x = 84 → x = 12'])))+
 R(B('Where is the orthocenter?',TBL(['Triangle','Orthocenter'],[['Acute','inside'],['Right','at the right-angle vertex'],['Obtuse','outside']]),{fig:F(CXF('orthocenter'),200)}))+
 TIP('MEDIAN vs ALTITUDE','A median goes to the midpoint. An altitude makes a right angle. They are the same only in special triangles.')),
];
})();
