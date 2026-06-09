
        // Music Player Logic
        const music = document.getElementById('bgMusic');
        const musicPlayer = document.getElementById('musicPlayer');
        const playBtn = document.getElementById('playBtn');
        const playIcon = document.getElementById('playIcon');
        const progressFill = document.getElementById('progressFill');
        const muteIcon = document.getElementById('muteIcon');
        let isPlaying = false;
        let isMuted = false;

        function startExperience() {
            document.getElementById('startOverlay').classList.add('hidden');
            playMusic();
            launchConfetti();
        }

        function playMusic() {
            music.play().then(() => {
                isPlaying = true;
                updatePlayerUI();
            }).catch(err => {
                console.log('Autoplay blocked:', err);
            });
        }

        function toggleMusic() {
            if (isPlaying) {
                music.pause();
                isPlaying = false;
            } else {
                music.play();
                isPlaying = true;
            }
            updatePlayerUI();
        }

        function updatePlayerUI() {
            if (isPlaying) {
                playIcon.textContent = '⏸';
                playBtn.classList.remove('paused');
                musicPlayer.classList.remove('paused');
            } else {
                playIcon.textContent = '▶';
                playBtn.classList.add('paused');
                musicPlayer.classList.add('paused');
            }
        }

        function toggleMute() {
            isMuted = !isMuted;
            music.muted = isMuted;
            muteIcon.textContent = isMuted ? '🔇' : '🔊';
        }

        function seekMusic(e) {
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            music.currentTime = pos * music.duration;
        }

        music.addEventListener('timeupdate', () => {
            if (music.duration) {
                const progress = (music.currentTime / music.duration) * 100;
                progressFill.style.width = progress + '%';
            }
        });

        // Create floating particles
        function createParticles() {
            const container = document.getElementById('particles');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const size = Math.random() * 20 + 5;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 15 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
                
                container.appendChild(particle);
            }
        }

        // Custom cursor
        function initCursor() {
            const dot = document.getElementById('cursor-dot');
            const outline = document.getElementById('cursor-outline');
            
            document.addEventListener('mousemove', (e) => {
                dot.style.left = e.clientX + 'px';
                dot.style.top = e.clientY + 'px';
                
                setTimeout(() => {
                    outline.style.left = e.clientX - 16 + 'px';
                    outline.style.top = e.clientY - 16 + 'px';
                }, 50);
            });
            
            document.addEventListener('mousedown', () => {
                dot.style.transform = 'scale(0.5)';
                outline.style.transform = 'scale(0.8)';
            });
            
            document.addEventListener('mouseup', () => {
                dot.style.transform = 'scale(1)';
                outline.style.transform = 'scale(1)';
            });
        }

        // Scroll animations
        function initScrollAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.poem-line').forEach((line, index) => {
                line.style.transitionDelay = (index * 0.1) + 's';
                observer.observe(line);
            });

            const galleryObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = entry.target.classList.contains('gallery-img-3') ? 'rotate(-2deg)' : 'rotate(2deg)';
                    }
                });
            }, { threshold: 0.2 });

            galleryObserver.observe(document.getElementById('gallery3'));
            galleryObserver.observe(document.getElementById('gallery4'));
        }

        // Confetti Effect
        class ConfettiParticle {
            constructor(canvas) {
                this.canvas = canvas;
                this.ctx = canvas.getContext('2d');
                this.x = Math.random() * canvas.width;
                this.y = -10;
                this.size = Math.random() * 10 + 5;
                this.speedY = Math.random() * 3 + 2;
                this.speedX = Math.random() * 2 - 1;
                this.color = ['#00bcd4', '#0097a7', '#006064', '#80deea', '#b2ebf2', '#e0f7fa'][Math.floor(Math.random() * 6)];
                this.rotation = Math.random() * 360;
                this.rotationSpeed = Math.random() * 5 - 2.5;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.rotation += this.rotationSpeed;
                
                if (this.y > this.canvas.height) {
                    this.y = -10;
                    this.x = Math.random() * this.canvas.width;
                }
            }

            draw() {
                this.ctx.save();
                this.ctx.translate(this.x, this.y);
                this.ctx.rotate(this.rotation * Math.PI / 180);
                this.ctx.fillStyle = this.color;
                this.ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
                this.ctx.restore();
            }
        }

        let confettiParticles = [];
        let confettiAnimationId = null;

        function launchConfetti() {
            const canvas = document.getElementById('confetti-canvas');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            confettiParticles = [];
            for (let i = 0; i < 150; i++) {
                confettiParticles.push(new ConfettiParticle(canvas));
            }
            
            if (confettiAnimationId) {
                cancelAnimationFrame(confettiAnimationId);
            }
            
            let frames = 0;
            const maxFrames = 300;
            
            function animate() {
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                confettiParticles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });
                
                frames++;
                if (frames < maxFrames) {
                    confettiAnimationId = requestAnimationFrame(animate);
                } else {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                }
            }
            
            animate();
        }

        // Parallax effect
        function initParallax() {
            document.addEventListener('mousemove', (e) => {
                const mouseX = e.clientX / window.innerWidth - 0.5;
                const mouseY = e.clientY / window.innerHeight - 0.5;
                
                const img1 = document.querySelector('.float-img-1');
                const img2 = document.querySelector('.float-img-2');
                
                if (img1) {
                    img1.style.transform = `translate(${mouseX * 30}px, ${mouseY * 30}px) rotate(-3deg)`;
                }
                if (img2) {
                    img2.style.transform = `translate(${mouseX * -30}px, ${mouseY * -30}px) rotate(3deg)`;
                }
            });
        }

        // Scroll to content
        function scrollToContent() {
            document.getElementById('content').scrollIntoView({ behavior: 'smooth' });
        }

        // 3D tilt effect
        function initTiltEffect() {
            const cards = document.querySelectorAll('.glass-card, .memory-card');
            
            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;
                    
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
                });
            });
        }

        // Initialize
        window.addEventListener('DOMContentLoaded', () => {
            createParticles();
            initCursor();
            initScrollAnimations();
            initParallax();
            initTiltEffect();
            
            const subtitle = document.querySelector('.subtitle');
            const text = subtitle.textContent;
            subtitle.textContent = '';
            subtitle.classList.add('typing-text');
            
            let i = 0;
            const typeInterval = setInterval(() => {
                if (i < text.length) {
                    subtitle.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typeInterval);
                    subtitle.classList.remove('typing-text');
                }
            }, 50);
        });

        window.addEventListener('resize', () => {
            const canvas = document.getElementById('confetti-canvas');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    