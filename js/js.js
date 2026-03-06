(function () {
    /* Cursor */
    const cur = document.getElementById('cur');
    const ring = document.getElementById('ring');
    let rx=0, ry=0, mx=0, my=0;
    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cur.style.left = mx+'px'; cur.style.top = my+'px';
    });
    (function anim() {
        rx += (mx-rx)*.12; ry += (my-ry)*.12;
        ring.style.left = rx+'px'; ring.style.top = ry+'px';
        requestAnimationFrame(anim);
    })();
    document.querySelectorAll('a,button').forEach(el => {
        el.addEventListener('mouseenter', () => { cur.classList.add('big'); ring.classList.add('big'); });
        el.addEventListener('mouseleave', () => { cur.classList.remove('big'); ring.classList.remove('big'); });
    });

    /* Header scroll */
    window.addEventListener('scroll', () => {
        document.getElementById('hdr').classList.toggle('scrolled', scrollY > 40);
    }, { passive: true });

    /* Menu mobile */
    const nav = document.getElementById('nav');
    const ov  = document.getElementById('mOv');
    const closeNav = () => { nav.classList.remove('on'); ov.classList.remove('on'); document.body.style.overflow = ''; };
    document.getElementById('mBtn').addEventListener('click', () => {
        const o = nav.classList.toggle('on');
        ov.classList.toggle('on', o);
        document.body.style.overflow = o ? 'hidden' : '';
    });
    ov.addEventListener('click', closeNav);
    document.querySelectorAll('.nav-list a').forEach(a => a.addEventListener('click', closeNav));

    /* Projetos */
    const projetos = [
        {
            titulo: 'PROJETO SKYNET ANGOLA',
            subtitulo: 'CAMPANHA INSTITUCIONAL',
            descricao: 'Desenvolvimento de campanha institucional completa para a Skynet Angola, incluindo identidade visual, materiais gráficos e estratégia de comunicação.',
            selo: 'FJ', categoria: 'Branding', imagem: 'img/SKY.jpeg'
        },
        {
            titulo: 'Identidade Visual',
            subtitulo: 'Branding & Aplicações de Marca',
            descricao: 'Criação de identidade visual e campanha promocional para a marca Jaci Food & Avanti, com foco em apetência visual e conexão emocional com o público.',
            selo: 'FJ', categoria: 'Branding & Aplicações de Marca', imagem: 'img/avanti.jpeg'
        },
        {
            titulo: 'AP Consultòria',
            subtitulo: 'Viagem',
            descricao: 'Desenvolvimento de identidade visual para plataforma de Consultória de viagem, transmitindo modernidade e credibilidade.',
            selo: 'FJ', categoria: 'Campanha Intitucional', imagem: 'img/viagem.jpeg'
        }
    ];

    const grid = document.getElementById('pgrid');
    projetos.forEach((p, i) => {
        const el = document.createElement('div');
        el.className = 'project-item';
        el.innerHTML = `
            <img src="${p.imagem}" alt="${p.titulo}" loading="lazy">
            <div class="p-ov">
                <span class="p-num">${String(i+1).padStart(2,'0')}</span>
                <span class="p-cat">${p.categoria}</span>
                <h3 class="p-tit">${p.titulo}</h3>
                <p class="p-sub">${p.subtitulo}</p>
                <span class="p-arr"><i class="fas fa-arrow-right"></i></span>
            </div>`;
        grid.appendChild(el);
    });

    /* Modal */
    const modal = document.getElementById('modal');
    const open = p => {
        document.getElementById('mImg').src = p.imagem;
        document.getElementById('mCat').textContent = p.categoria;
        document.getElementById('mTit').textContent = p.titulo;
        document.getElementById('mDes').textContent = p.descricao;
        document.getElementById('mSel').textContent = p.selo;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    };
    const close = () => { modal.classList.remove('show'); document.body.style.overflow = ''; };
    document.querySelectorAll('.project-item').forEach((el, i) => el.addEventListener('click', () => open(projetos[i])));
    document.getElementById('mCl').addEventListener('click', close);
    document.getElementById('mBg').addEventListener('click', close);
    document.addEventListener('keydown', e => e.key === 'Escape' && close());

})();