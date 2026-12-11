(function(){
'use strict';
if(typeof LEGAL==='undefined')return;
const date1=document.querySelector('[data-privacy-date]');if(date1)date1.textContent=LEGAL.privacyLastUpdated;
const date2=document.querySelector('[data-terms-date]');if(date2)date2.textContent=LEGAL.termsLastUpdated;
document.querySelectorAll('[data-legal-email]').forEach(a=>{a.textContent=LEGAL.email;a.href='mailto:'+LEGAL.email});
document.querySelectorAll('[data-legal-identity]').forEach(d=>{
  const lines=[];
  if(LEGAL.legalName)lines.push(['Verified legal owner',LEGAL.legalName]);
  if(LEGAL.postalAddress)lines.push(['Postal address',LEGAL.postalAddress]);
  if(LEGAL.companyRegistration)lines.push(['Registration',LEGAL.companyRegistration]);
  if(!lines.length)return;
  d.hidden=false;d.style.marginTop='13px';
  lines.forEach(([label,value])=>{let p=document.createElement('p');p.style.margin='3px 0';const strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong,document.createTextNode(value));d.append(p)});
});
})();
