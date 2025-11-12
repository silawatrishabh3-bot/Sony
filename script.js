  const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Product card interaction
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', () => {
                console.log('Product clicked:', card.querySelector('.product-name').textContent);
            });
        });

        // CTA button interactions
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (!e.target.closest('a')) {
                    console.log('Button clicked:', e.target.textContent);
                }
            });
        });
    </script>
</body>
</html>