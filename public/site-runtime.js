(function(){if(window.__optimumGoogleTracking)return;window.__optimumGoogleTracking=true;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config','AW-397121812');
var forwardedPhone;
var forwardedDisplay;
var phoneObserver;
var clinicPhonePattern = /(?:\+?1[ .-]?)?(?:\(516\)|516)[ .-]?495[ .-]?4908/g;
function updateClinicCallLinks() {
  document.querySelectorAll('a[href^="tel:"]').forEach(function(link) {
    var digits = link.getAttribute('href').slice(4).replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    if (digits !== '5164954908') return;
    link.href = 'tel:' + forwardedPhone;
    var walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      var node = walker.currentNode;
      var replacement = node.nodeValue.replace(clinicPhonePattern, forwardedDisplay);
      if (replacement !== node.nodeValue) node.nodeValue = replacement;
    }
    var label = link.getAttribute('aria-label');
    if (label) link.setAttribute('aria-label', label.replace(clinicPhonePattern, forwardedDisplay));
  });
}
window.gtag('config', 'AW-397121812/vA2dCNbkpOAcEJSyrr0B', {
  phone_conversion_number: '516-495-4908',
  phone_conversion_callback: function(formattedNumber, mobileNumber) {
    if (!formattedNumber || !/^\+?\d{10,15}$/.test(mobileNumber) || mobileNumber.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '') === '5164954908') return;
    forwardedPhone = mobileNumber;
    forwardedDisplay = formattedNumber;
    updateClinicCallLinks();
    if (!phoneObserver) {
      phoneObserver = new MutationObserver(updateClinicCallLinks);
      phoneObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    }
  }
});
if(!document.querySelector('script[data-optimum-google-tag]')){var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id=AW-397121812';t.dataset.optimumGoogleTag='true';document.head.appendChild(t)}var live=/^(www\.)?optimumlaserhairremoval\.com$/.test(location.hostname),pending='optimum_confirmed_lead_v2',endpoint='https://api.web3forms.com/submit',key='a716156d-540b-46e2-b5c5-92fe9efc84c5',bookingUrl='https://plugin.myonlineappointment.com/External/BookingPlugin/?sid=0&guid=dc3faad1-130b-4594-9fd0-27c386264ba3&customerId=29772';function source(f){var n=f.querySelector('[name="form_name"],[name="form"]');return n&&n.value?n.value:location.pathname==='/contact-us'?'contact':location.pathname==='/'?'homepage':'website'}function hidden(f,n,v){var i=f.querySelector('input[name="'+n+'"]');if(!i){i=document.createElement('input');i.type='hidden';i.name=n;f.appendChild(i)}i.value=v}function configure(f){if(!(f instanceof HTMLFormElement))return;var u=new URL(f.action,location.href);if(u.hostname!=='formsubmit.co')return;var s=source(f);f.dataset.optimumWeb3Form='true';f.action=endpoint;f.method='POST';hidden(f,'access_key',key);hidden(f,'from_name','Optimum Laser Website');hidden(f,'subject','New Optimum Laser lead — '+s);hidden(f,'redirect',new URL('/thank-you?form='+encodeURIComponent(s),location.origin).href)}function startForms(){configureAll();new MutationObserver(configureAll).observe(document.documentElement,{childList:true,subtree:true})}function configureAll(){Array.prototype.forEach.call(document.forms,configure)}if(document.readyState==='complete')setTimeout(startForms,0);else window.addEventListener('load',function(){setTimeout(startForms,0)},{once:true});document.addEventListener('click',function(e){var b=e.target instanceof Element&&e.target.closest('a');if(b&&/book a free consultation/i.test(b.textContent||'')){e.preventDefault();location.assign(bookingUrl)}},true);document.addEventListener('click',function(e){var a=e.target instanceof Element&&e.target.closest('a[href^="tel:"]');if(a&&live)gtag('event','conversion',{send_to:'AW-397121812/MOdwCNec7P4BEJSyrr0B',transport_type:'beacon'})},true);
function trackFormAttempt(event) {
  var form = event.target;
  if (!live || !(form instanceof HTMLFormElement) || event.defaultPrevented || !form.checkValidity()) return;
  configure(form);
  var action = new URL(form.action, location.href);
  if (action.hostname !== 'api.web3forms.com' || action.pathname !== '/submit') return;

  var formName = source(form);
  var id = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
  var confirmation = new URL('/thank-you', location.origin);
  confirmation.searchParams.set('form', formName);
  confirmation.searchParams.set('lead', id);
  try {
    sessionStorage.setItem(pending, JSON.stringify({ id: id, form: formName, created: Date.now() }));
    sessionStorage.removeItem('optimum_pending_lead');
  } catch (error) {
    return;
  }
  hidden(form, 'redirect', confirmation.href);
}
document.addEventListener('submit', trackFormAttempt);

if (live && location.pathname === '/thank-you') {
  try {
    var params = new URL(location.href).searchParams;
    var submission = JSON.parse(sessionStorage.getItem(pending) || 'null');
    if (params.get('preview') !== '1' && submission && submission.id === params.get('lead') && submission.form === params.get('form') && Date.now() - submission.created < 1800000) {
      sessionStorage.removeItem(pending);
      window.dataLayer.push({event: 'generate_lead', lead_form: submission.form, lead_type: 'form_submission'});
      window.gtag('event', 'conversion', {
        send_to: 'AW-397121812/CqaHCJPbrq0dEJSyrr0B',
        transaction_id: submission.id,
        value: 0,
        currency: 'USD'
      });
    }
  } catch (error) { }
}
})();
