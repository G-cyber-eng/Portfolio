        const texts = ["Frontend Developer", "SEO Expert"];
        let i = 0, j = 0, current = "", isDeleting = false;
        function type() {
            const el = document.getElementById("typing");
            if (isDeleting) {
                current = texts[i].substring(0, j--);
            } else {
                current = texts[i].substring(0, j++);
            }
            el.textContent = current;
            if (!isDeleting && j === texts[i].length) {
                isDeleting = true;
                setTimeout(type, 1500);
            } else if (isDeleting && j === 0) {
                isDeleting = false;
                i = (i + 1) % texts.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, 100);
            }
        }
        type();
        document.querySelector('.hamburger').addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
        });
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
                document.querySelector('.nav-links').classList.remove('active');
            });
        });
        const toggle = document.getElementById('theme-toggle');
        toggle.addEventListener('click', () => {
            const isDark = document.body.getAttribute('data-theme') === 'dark';
            document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
            toggle.innerHTML = isDark ? 'Moon' : 'Sun';
        });
        document.querySelectorAll('.project-card').forEach(card => card.classList.add('show'));