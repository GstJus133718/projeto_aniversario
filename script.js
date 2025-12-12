document.addEventListener('DOMContentLoaded', function() {
    // Slider de Fotos
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slider-img');
    const totalSlides = slides.length;

    function showSlides() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (index === slideIndex) {
                slide.classList.add('active');
            }
        });
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % totalSlides;
        showSlides();
    }

    function prevSlide() {
        slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
        showSlides();
    }

    // Verifica se os botões existem antes de adicionar o event listener
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-play do slider
    if (totalSlides > 0) { // Só inicia o autoplay se houver slides
        setInterval(nextSlide, 5000); // Muda a foto a cada 5 segundos
        showSlides(); // Mostra a primeira foto ao carregar
    }


    // Smooth scrolling
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Galeria Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.close-btn');

    if (lightbox && lightboxImg && lightboxCaption && closeBtn) { // Verifica se todos os elementos existem
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                lightbox.style.display = 'block';
                lightboxImg.src = item.dataset.full; // Pega a imagem em tamanho real
                lightboxCaption.innerHTML = item.alt;
            });
        });

        closeBtn.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
            }
        });
    }


    // Presentes Virtuais
    const giftButtons = document.querySelectorAll('.open-gift-btn');
    const giftModal = document.getElementById('gift-modal');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    const modalGiftImg = document.getElementById('modal-gift-img');
    const modalGiftMessage = document.getElementById('modal-gift-message');

    const giftData = {
        flor: {
            img: 'assets/icons/flor_aberta.png', // Imagem de uma flor mais elaborada
            message: 'Esta flor representa a beleza e a delicadeza do nosso amor!'
        },
        chocolate: {
            img: 'assets/icons/chocolate_aberto.png', // Imagem de um chocolate mais elaborado
            message: 'Um docinho para adoçar ainda mais o nosso dia, assim como você adoça minha vida!'
        }
        // Adicione mais presentes aqui
    };

    if (giftModal && closeModalBtn && modalGiftImg && modalGiftMessage) {
        giftButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const giftType = e.target.closest('.gift-card').dataset.gift;
                const gift = giftData[giftType];

                if (gift) {
                    modalGiftImg.src = gift.img;
                    modalGiftMessage.textContent = gift.message;
                    giftModal.style.display = 'flex'; // Usar flex para centralizar
                }
            });
        });

        closeModalBtn.addEventListener('click', () => {
            giftModal.style.display = 'none';
        });

        giftModal.addEventListener('click', (e) => {
            if (e.target === giftModal) {
                giftModal.style.display = 'none';
            }
        });
    }


    // Música de Fundo
    const music = document.getElementById('background-music');
    const playPauseBtn = document.getElementById('play-pause-btn');

    let isPlaying = false; // Será atualizado pela lógica de autoplay

    if (music && playPauseBtn) { // Verifica se os elementos existem
        // Tentar dar play na música assim que a página carregar
        (function() {
            const playPromise = music.play();

            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    // Autoplay iniciado com sucesso
                    isPlaying = true;
                    playPauseBtn.textContent = 'Pause ⏸️';
                }).catch(error => {
                    // Autoplay foi bloqueado pelo navegador
                    isPlaying = false;
                    playPauseBtn.textContent = 'Play ▶️'; // Volta para Play, pois não conseguiu iniciar
                    console.warn("Autoplay de áudio foi bloqueado. O usuário precisará clicar no Play.", error);
                });
            } else { // Fallback para navegadores mais antigos que não retornam uma Promise
                isPlaying = music.paused === false; // Verifica se já está tocando
                playPauseBtn.textContent = isPlaying ? 'Pause ⏸️' : 'Play ▶️';
            }
        })();

        playPauseBtn.addEventListener('click', () => {
            if (isPlaying) {
                music.pause();
                playPauseBtn.textContent = 'Play ▶️';
            } else {
                music.play().then(_ => {
                    playPauseBtn.textContent = 'Pause ⏸️';
                }).catch(error => {
                    console.error("Erro ao tentar dar play na música:", error);
                    alert("Não foi possível iniciar a música. Por favor, verifique as configurações do navegador.");
                });
            }
            isPlaying = !isPlaying;
        });
        // Removida a lógica do muteUnmuteBtn, pois o botão não está no HTML fornecido.
    }


    // --- Novo Contador de Tempo Decorrido desde uma Data Específica ---
    const elapsedTimeDisplay = document.getElementById('elapsed-time-since-start');

    // **IMPORTANTE**: Modifique esta data para uma data NO PASSADO em relação à data atual.
    // Exemplo: "01/01/2023 00:00:00" para 1º de Janeiro de 2023.
    const initialRelationshipDateString = "12/06/2025 21:00:00"; // EX.: "06/12/2021 00:00:00"

    /**
     * Calcula o tempo decorrido desde uma data inicial até a data atual.
     *
     * @param {string} startDateString A data e hora inicial como uma string no formato "DD/MM/YYYY HH:mm:ss" ou "DD/MM/YYYY".
     * @returns {object} Um objeto contendo os detalhes do tempo decorrido ou um erro.
     */
    function calculateElapsedTimeDetails(startDateString) {
        const currentDate = new Date(); // Data e hora atual (fuso horário local do navegador do usuário)
        let startDate;

        // Regex para parsear "DD/MM/YYYY HH:mm:ss" ou "DD/MM/YYYY"
        const parts = startDateString.match(/(\d{2})\/(\d{2})\/(\d{4})(?:(?:\s)(\d{2}):(\d{2}):(\d{2}))?/);

        if (parts) {
            // new Date(year, monthIndex, day, hour, minute, second)
            // monthIndex é 0-indexado, então subtraímos 1 do mês.
            startDate = new Date(
                parseInt(parts[3], 10), // Ano
                parseInt(parts[2], 10) - 1, // Mês (0-11)
                parseInt(parts[1], 10), // Dia
                parseInt(parts[4] || 0, 10), // Hora (default 0 se não fornecido)
                parseInt(parts[5] || 0, 10), // Minuto (default 0)
                parseInt(parts[6] || 0, 10)  // Segundo (default 0)
            );
        } else {
            return { error: `Formato de data inicial inválido para "${startDateString}". Esperado "DD/MM/YYYY HH:mm:ss" ou "DD/MM/YYYY".` };
        }

        // Verifica se a data foi parseada corretamente (evita datas como "Feb 30" ou outros valores inválidos)
        if (isNaN(startDate.getTime())) { // Verifica se é uma data inválida
            return { error: `A data inicial "${startDateString}" é inválida.` };
        }

        if (startDate > currentDate) {
            return { error: `A data inicial é futura. Não há tempo decorrido para exibir.` };
        }

        // Formato da data inicial para exibição
        const formattedStartDate = startDate.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false // Formato 24 horas
        });

        // Calcula a diferença total em milissegundos
        const diffMillis = currentDate.getTime() - startDate.getTime();

        // Calcula horas, dias e semanas totais (arredondados para baixo)
        const totalHours = Math.floor(diffMillis / (1000 * 60 * 60));
        const totalDays = Math.floor(diffMillis / (1000 * 60 * 60 * 24));
        const totalWeeks = Math.floor(totalDays / 7);

        // Cálculo de meses "completos"
        let fullMonths = (currentDate.getFullYear() - startDate.getFullYear()) * 12;
        fullMonths += currentDate.getMonth() - startDate.getMonth();

        if (currentDate.getDate() < startDate.getDate()) {
            fullMonths--;
        }
        fullMonths = Math.max(0, fullMonths); // Garante que não seja negativo

        return {
            startDateFormatted: formattedStartDate,
            months: fullMonths,
            weeks: totalWeeks,
            days: totalDays,
            hours: totalHours
        };
    }

    function updateElapsedTimeCounter() {
        if (elapsedTimeDisplay) { // Verifica se o elemento existe
            const data = calculateElapsedTimeDetails(initialRelationshipDateString);

            if (data.error) {
                elapsedTimeDisplay.innerHTML = `<p style="color: red;">${data.error}</p>`;
            } else {
                elapsedTimeDisplay.innerHTML = `
                    <p>Desde ${data.startDateFormatted}:</p>
                    <ul>
                        <li><strong>Meses:</strong> ${data.months}</li>
                        <li><strong>Semanas:</strong> ${data.weeks}</li>
                        <li><strong>Dias:</strong> ${data.days}</li>
                        <li><strong>Horas:</strong> ${data.hours}</li>
                    </ul>
                `;
            }
        }
    }

    if (elapsedTimeDisplay) {
        updateElapsedTimeCounter();
        setInterval(updateElapsedTimeCounter, 1000); // Atualiza a cada segundo
    }


    // --- Lógica Removida: Antigo Contador Regressivo para Data Futura ---
    // A div com id="countdown-display" não foi encontrada no HTML fornecido,
    // então sua lógica JavaScript foi removida para evitar erros.
    // Se você quiser este contador de volta, adicione a div de volta no HTML:
    /*
    <div class="countdown-timer">
        <h3>Contagem Regressiva para [Nome do Evento] ⏳</h3>
        <p id="countdown-display"></p>
    </div>
    */
    // E então adicione o código JS abaixo de volta aqui:
    /*
    const countdownDisplay = document.getElementById('countdown-display');
    const targetDate = new Date('2025-05-20T00:00:00').getTime(); // Defina a data especial (Ano-Mês-Dia)

    if (countdownDisplay) {
        const updateCountdown = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(updateCountdown);
                countdownDisplay.innerHTML = "🎉 Nosso Dia Chegou! 🎉";
            } else {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                countdownDisplay.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
            }
        }, 1000);
    }
    */

}); // Fim do DOMContentLoaded