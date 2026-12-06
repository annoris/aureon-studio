// Local preview: contact information never leaves this computer.
document.addEventListener('submit',function(event){
 const form=event.target;if(!(form instanceof HTMLFormElement))return;
 event.preventDefault();event.stopImmediatePropagation();
 let notice=form.querySelector('[data-local-notice]');
 if(!notice){notice=document.createElement('p');notice.dataset.localNotice='true';notice.setAttribute('role','status');notice.style.cssText='padding:1rem;border:1px solid currentColor;margin-top:1rem;font:inherit;line-height:1.5';form.appendChild(notice);}
 notice.textContent='Local preview only. Your message has not been sent. Connect your own contact service before publishing.';
 notice.scrollIntoView({block:'nearest',behavior:'smooth'});
},true);
