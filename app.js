(() => {
  document.querySelectorAll('.menu-toggle').forEach(menuButton => {
    const nav = document.getElementById(menuButton.getAttribute('aria-controls'));
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
      nav?.classList.toggle('is-open', open);
    });
    nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'فتح قائمة التنقل');
    }));
  });

  const stations = [
    { title: 'يقتنع صوتك', skill: 'التواصل', prompt: 'تصل إلى الفريق بطاقة تحدد جمهورًا وحاجة جامعية. صيغوا رسالة قصيرة، ثم يبرر كل طالب قراره خلال 30 ثانية، ويجيب عن سؤال من الجمهور.', output: 'رسالة لا تتجاوز 100 كلمة وعرض شفهي مدته 60 ثانية.', evidence: 'وضوح الفكرة، ملاءمتها للجمهور، الإصغاء، ورد يستند إلى السؤال.' },
    { title: 'بذكاء فكّر', skill: 'التفكير النقدي', prompt: 'تصل للفريق بيانات ناقصة وبعضها متعارض حول مشكلة طلابية. افحصوا موثوقية المصدر، وحددوا ما ينقصكم، وقارنوا ثلاثة بدائل قبل التوصية. في نهاية المهمة يبرر كل طالب قراره خلال 30 ثانية.', output: 'توصية واحدة مدعومة بدليل، مع افتراضين ومخاطرتين معلنتين.', evidence: 'التحقق من المعلومة، جودة السؤال، المقارنة المنصفة، وتبرير الرأي.' },
    { title: 'الميدان في القيادة', skill: 'القيادة والعمل الجماعي', prompt: 'تتوزع بطاقات أدوار ومصالح متعارضة على أعضاء الفريق مع مورد محدود. على الفريق الاتفاق على أولوية وتنفيذها مع إتاحة فرصة مشاركة كل عضو، ويبرر كل طالب قرارًا خلال 30 ثانية.', output: 'خطة من ثلاث خطوات، توزيع مسؤوليات، وقرار موثق خلال زمن محدد.', evidence: 'إشراك الآخرين، تنظيم الحوار، إدارة الخلاف، وتحمل المسؤولية.' },
    { title: 'المستقبل الرقمي', skill: 'الثقافة الرقمية', prompt: 'يحلل الفريق مجموعة بيانات صغيرة باستخدام أداة رقمية معتمدة ومتاحة للجميع. تظهر خلال المهمة معلومة شخصية يجب التعامل معها بحذر، ويبرر كل طالب قراره خلال 30 ثانية.', output: 'استنتاجان قابلان للتحقق، تصور بصري مبسط، وتوصية تحمي الخصوصية.', evidence: 'اختيار الأداة، سلامة الاستنتاج، التحقق من المخرجات، وحماية البيانات.' },
    { title: 'المبادرة إلى الفكرة', skill: 'الابتكار', prompt: 'يحدد الفريق حاجة مستخدم في الحرم الجامعي، ويولد ثلاثة حلول، ثم يصنع نموذجًا ورقيًا سريعًا ويختبره على بطاقة مستخدم موحدة، ويبرر كل طالب قراره خلال 30 ثانية.', output: 'نموذج أولي بسيط، ملاحظة اختبار، وتعديل واحد مبرر.', evidence: 'فهم الحاجة، تنوع الأفكار، تقبل الملاحظات، والتحسين بناء على دليل.' },
    { title: 'الضغط تحت', skill: 'إدارة الأزمات', prompt: 'يعالج الفريق حادثًا تشغيليًا افتراضيًا بموارد محدودة، ثم يتلقى تحديثًا مفاجئًا يغير مستوى الخطر. يبرر كل طالب قرارًا خلال 30 ثانية. لا تستخدم بيانات أو حوادث حقيقية.', output: 'ترتيب أولويات، توزيع أدوار، قرار تصعيد، وتحديث موثق بعد المستجد.', evidence: 'تقدير الخطر، الهدوء، ملاءمة التصعيد، وتعديل القرار عند ظهور دليل.' }
  ];
  const fields = {
    title: document.querySelector('#station-title'), skill: document.querySelector('#station-skill'),
    prompt: document.querySelector('#station-prompt'), output: document.querySelector('#station-output'),
    evidence: document.querySelector('#station-evidence'), index: document.querySelector('#station-index')
  };
  const tabs = [...document.querySelectorAll('.station-tab')];
  function selectStation(index, focusPanel = false) {
    const station = stations[index];
    if (!station) return;
    Object.entries(fields).forEach(([key, element]) => { if (element) element.textContent = key === 'index' ? `المحطة ${String(index + 1).padStart(2, '0')}` : station[key]; });
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    if (focusPanel) document.querySelector('#station-panel')?.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectStation(index));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowLeft' ? 1 : -1) + tabs.length) % tabs.length;
      selectStation(next); tabs[next].focus();
    });
  });
  selectStation(0);

  const dialog = document.querySelector('#station-dialog');
  dialog?.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  document.querySelectorAll('.nav-menu a').forEach(link => link.addEventListener('click', () => {
    link.closest('details')?.removeAttribute('open');
  }));

  document.querySelectorAll('.skill-card').forEach(card => {
    const toggle = card.querySelector('.skill-toggle');
    const detail = toggle ? document.getElementById(toggle.getAttribute('aria-controls')) : null;
    if (!toggle || !detail) return;
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(expanded));
      detail.hidden = !expanded;
      card.classList.toggle('is-active', expanded);
      const symbol = toggle.querySelector('span');
      if (symbol) symbol.textContent = expanded ? '−' : '+';
    });
  });

  const motionSafe = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motionSafe && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('has-reveal');
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('main > .section, main > .athar-intro, main > .profile-footer-cta').forEach(section => reveal.observe(section));
  }
})();
