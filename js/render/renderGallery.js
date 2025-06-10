export function renderGallery(images, options = {}) {
    const {
        previewContainerSelector = '#my-gallery-container',
        openButtonSelector = '#open-gallery'
    } = options;

    const previewContainer = document.querySelector(previewContainerSelector);
    const openButton = document.querySelector(openButtonSelector);

    // Create preview
    previewContainer.innerHTML = '';
    previewContainer.classList.add('gallery-preview');

    images.slice(0, 3).forEach((img, i) => {
        const imgEl = document.createElement('img');
        imgEl.src = img.url;
        imgEl.dataset.index = i;
        imgEl.addEventListener('click', () => openModalAtIndex(i));
        previewContainer.appendChild(imgEl);
    });

    // Create modal once
    let modal = document.querySelector('.gallery-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.classList.add('gallery-modal');

        modal.innerHTML = `
            <button class="close">✕</button>
            <button class="prev">←</button>
            <img />
            <p class="indicator"></p>
            <button class="next">→</button>
        `;

        document.body.appendChild(modal);
    }

    const imageEl = modal.querySelector('img');
    const indicator = modal.querySelector('.indicator');
    const closeBtn = modal.querySelector('.close');
    const prevBtn = modal.querySelector('.prev');
    const nextBtn = modal.querySelector('.next');

    let currentIndex = 0;

    function updateImage() {
        imageEl.src = images[currentIndex].url;
        indicator.textContent = `Image ${currentIndex + 1} of ${images.length}`;
    }

    function openModalAtIndex(index) {
        currentIndex = index;
        updateImage();
        modal.style.display = 'flex';
    }

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        history.replaceState(null, null, " ");
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
    });

    openButton.addEventListener('click', () => {
        openModalAtIndex(0);
    });

    window.addEventListener('hashchange', () => {
        if (location.hash === '#gallery') {
            openModalAtIndex(0);
        }
    });
}

