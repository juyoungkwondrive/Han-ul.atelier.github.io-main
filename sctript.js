// 페이지 로딩이 완료되면 실행
document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('image-gallery');
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeModal = document.querySelector('.close');

    // db.json 파일을 불러와서 갤러리를 만드는 함수
    async function createGallery() {
        try {
            const response = await fetch('db.json'); // db.json 파일 가져오기
            const data = await response.json(); // json 형식으로 변환

            // 이미지 데이터가 없으면 함수 종료
            if (!data.images) return;

            // 각 이미지에 대해 갤러리 아이템 생성
            data.images.forEach(imageInfo => {
                const item = document.createElement('div');
                item.className = 'gallery-item';

                const img = document.createElement('img');
                img.src = `image/${imageInfo.url}`; // image 폴더 안의 파일 경로
                img.alt = imageInfo.caption; // alt 속성에 설명 추가

                // 이미지 클릭 시 모달 열기
                img.addEventListener('click', () => {
                    modal.style.visibility = 'visible';
                    modal.style.opacity = 1;
                    modalImage.src = img.src;
                });

                item.appendChild(img);
                gallery.appendChild(item);
            });
        } catch (error) {
            console.error('갤러리를 만드는 중 오류가 발생했습니다:', error);
        }
    }

    // 모달 닫기 기능
    function setupModalClose() {
        closeModal.addEventListener('click', () => {
            modal.style.visibility = 'hidden';
            modal.style.opacity = 0;
        });

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.visibility = 'hidden';
                modal.style.opacity = 0;
            }
        });
    }

    createGallery(); // 갤러리 생성 함수 실행
    setupModalClose(); // 모달 닫기 이벤트 설정
});