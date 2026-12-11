const translations = {
      en: {
        'flashgame-description': 'Reverse engineering of familiar mini-games into simulators and reinforcement learning agent training',
        'quickstar-description': 'An image-slicing tool for dividing a single image across individual buttons in Samsung Good Lock QuickStar on Galaxy smartphones',
        'connect4-description': 'Development and release of a Windows Connect 4 application featuring reinforcement learning agents at three difficulty levels'
      },
      ko: {
        'flashgame-description': '우리가 알고 있는 여러가지 미니 게임들을 뜯어서 시뮬레이터로 변환한 후 강화학습으로 학습',
        'quickstar-description': '삼성 갤럭시 스마트폰의 굿락 퀵스타(Quickstar)에서 한 이미지를 잘라서 버튼마다 넣고 싶을 때 쉽게 잘라주는 기능.',
        'connect4-description': '강화학습으로 개발한 3단계의 Connect 4라는 보드게임을 윈도우로 플레이할 수 있는 프로그램 배포.'
      }
    };
    let currentLang = localStorage.getItem('lang') || 'en';

    function applyLanguage(lang) {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key] !== undefined) {
          el.textContent = translations[lang][key];
        }
      });
      document.documentElement.lang = lang;
      document.getElementById('lang-toggle').textContent = lang === 'en' ? 'Korean' : 'English';
      localStorage.setItem('lang', lang);
      currentLang = lang;
    }

    document.getElementById('lang-toggle').addEventListener('click', function() {
      applyLanguage(currentLang === 'en' ? 'ko' : 'en');
    });
    applyLanguage(currentLang);
