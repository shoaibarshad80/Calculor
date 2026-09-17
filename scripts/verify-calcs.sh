#!/bin/bash
# Automated verification of all 10 calculators
set -e
B="agent-browser"

echo "=== 1. BMI: 170cm / 65kg -> expect 22.5 Normal ==="
$B open "http://localhost:3000/#/calculator/bmi" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B find label "Height" fill "170" >/dev/null
$B find label "Weight" fill "65" >/dev/null
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 2. Age: DOB 1995-03-10, today -> expect 31y 6m 4d (2026-09-14) ==="
$B open "http://localhost:3000/#/calculator/age" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B find label "Date of birth" fill "1995-03-10" >/dev/null
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 3. Date Diff: 2026-01-01 -> 2026-03-15 => expect 73 days, 2m 14d, 53 weekdays ==="
$B open "http://localhost:3000/#/calculator/date-difference" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B find label "Start date" fill "2026-01-01" >/dev/null
$B find label "End date" fill "2026-03-15" >/dev/null
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 4. GPA: A(4cr) B(4cr) B+(3cr) A-(3cr) -> expect 3.50 ==="
$B open "http://localhost:3000/#/calculator/gpa" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B eval "(()=>{
const rows = document.querySelectorAll('form .grid.gap-2');
const credits = ['4','4','3','3'];
const grades = ['A','B','B+','A-'];
credits.forEach((c,i)=>{
  const cr = rows[i]?.querySelector('input[placeholder=\"Credits\"]');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
  setter.call(cr, c); cr.dispatchEvent(new Event('input',{bubbles:true}));
});
})()"
sleep 0.2
$B eval "(()=>{
const rows = document.querySelectorAll('form .grid.gap-2');
const grades = ['A','B','B+','A-'];
grades.forEach((g,i)=>{
  const sel = rows[i]?.querySelector('select');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set;
  setter.call(sel, g); sel.dispatchEvent(new Event('change',{bubbles:true}));
});
})()"
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 5. CGPA: 8.5x22, 9.0x24, 8.8x22 (10-scale) -> expect 8.77, 83.35% ==="
$B open "http://localhost:3000/#/calculator/cgpa" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B eval "(()=>{
const rows = document.querySelectorAll('form .grid.gap-2');
const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
const data = [['8.5','22'],['9.0','24'],['8.8','']];
data.forEach((d)=>{
  const gpa = rows[0]?.querySelectorAll('input[type=number]')[0];
});
// row1
let inputs = rows[0].querySelectorAll('input[type=number]');
setter.call(inputs[0], '8.5'); inputs[0].dispatchEvent(new Event('input',{bubbles:true}));
setter.call(inputs[1], '22'); inputs[1].dispatchEvent(new Event('input',{bubbles:true}));
inputs = rows[1].querySelectorAll('input[type=number]');
setter.call(inputs[0], '9.0'); inputs[0].dispatchEvent(new Event('input',{bubbles:true}));
setter.call(inputs[1], '24'); inputs[1].dispatchEvent(new Event('input',{bubbles:true}));
})()"
$B eval "(()=>{
const addBtn = Array.from(document.querySelectorAll('button')).find(b=>b.textContent.includes('Add semester'));
addBtn.click();
})()"
sleep 0.2
$B eval "(()=>{
const rows = document.querySelectorAll('form .grid.gap-2');
const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
const inputs = rows[2].querySelectorAll('input[type=number]');
setter.call(inputs[0], '8.8'); inputs[0].dispatchEvent(new Event('input',{bubbles:true}));
setter.call(inputs[1], '22'); inputs[1].dispatchEvent(new Event('input',{bubbles:true}));
})()"
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 6. Compound: 5000 @ 8%, 10y, monthly -> expect 11,098.20 ==="
$B open "http://localhost:3000/#/calculator/compound-interest" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B find label "Principal (starting amount)" fill "5000" >/dev/null
$B find label "Annual interest rate" fill "8" >/dev/null
$B find label "Time" fill "10" >/dev/null
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 7. Discount: 120 @ 30% off -> expect 84, save 36 ==="
$B open "http://localhost:3000/#/calculator/discount" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B find label "Original price" fill "120" >/dev/null
$B find label "Discount percentage" fill "30" >/dev/null
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== 8. Salary: 72000/yr, 18/4/6, 40hrs -> expect 4320/mo, 72% take-home ==="
$B open "http://localhost:3000/#/calculator/salary" >/dev/null 2>&1
$B wait --load networkidle >/dev/null 2>&1
$B find label "Gross salary" fill "72000" >/dev/null
$B find label "Income tax rate" fill "18" >/dev/null
$B find label "Social insurance rate" fill "4" >/dev/null
$B find label "Retirement / pension rate" fill "6" >/dev/null
$B find label "Working hours per week (optional)" fill "40" >/dev/null
$B find role button click --name "Calculate" >/dev/null
sleep 0.4
$B eval "document.querySelector('[role=status]')?.innerText.replace(/\n+/g,' | ')"

echo "=== ALL DONE ==="
