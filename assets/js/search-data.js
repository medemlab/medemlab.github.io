// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-medem",
    title: "MEDEM?",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "dropdown-professor",
              title: "PROFESSOR",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/professor/";
              },
            },{id: "dropdown-members",
              title: "MEMBERS",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/members/";
              },
            },{id: "dropdown-alumni",
              title: "ALUMNI",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/alumni/";
              },
            },{id: "dropdown-scope",
              title: "SCOPE",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/scope/";
              },
            },{id: "dropdown-projects",
              title: "PROJECTS",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/projects/";
              },
            },{id: "dropdown-patents",
              title: "PATENTS",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/patents/";
              },
            },{id: "nav-publications",
          title: "PUBLICATIONS",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "NEWS",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "news-medem이-한화에어로스페이스-ls사업부와-방위산업용-특수합금-연구를-개시하였습니다",
          title: 'MEDEM이 한화에어로스페이스 LS사업부와 방위산업용 특수합금 연구를 개시하였습니다.',
          description: "",
          section: "News",},{id: "news-이성호-박사과정-이정훈-석사과정-학생이-춘계-대한금속-재료학회에서-각각-학생구두발표-우수상을-수상하였습니다-축하합니다",
          title: '이성호 박사과정, 이정훈 석사과정 학생이 춘계 대한금속·재료학회에서 각각 학생구두발표 우수상을 수상하였습니다. 축하합니다!',
          description: "",
          section: "News",},{id: "news-이태경-교수님이-춘계-한국소성-가공학회에서-제14회-신진학술상을-수상하셨습니다",
          title: '이태경 교수님이 춘계 한국소성·가공학회에서 제14회 신진학술상을 수상하셨습니다.',
          description: "",
          section: "News",},{id: "news-mg-zn-y-mn-합금에-al을-첨가함으로써-발생하는-변화를-규명한-연구가-journal-of-magnesium-and-alloys에-게재되었습니다",
          title: 'Mg-Zn-Y-Mn 합금에 Al을 첨가함으로써 발생하는 변화를 규명한 연구가 Journal of Magnesium and Alloys에...',
          description: "",
          section: "News",},{id: "news-medem이-이공학학술연구기반구축사업-글로컬r-amp-amp-d지원-대상자로-최종-선정되었습니다-한국연구재단으로부터-향후-3년-간-7억-원을-지원받아-인공지능을-위한-소재-데이터베이스-구축-기술을-연구합니다",
          title: 'MEDEM이 이공학학술연구기반구축사업(글로컬R&amp;amp;amp;D지원) 대상자로 최종 선정되었습니다! 한국연구재단으로부터 향후 3년 간 7억 원을 지원받아 인공지능을...',
          description: "",
          section: "News",},{id: "news-이진규-석사과정-학생이-campus-asia-cross-strait-symposium에서-best-oral-presentation-award를-수상하였습니다-축하합니다",
          title: '이진규 석사과정 학생이 CAMPUS Asia+ Cross Strait Symposium에서 Best Oral Presentation Award를 수상하였습니다....',
          description: "",
          section: "News",},{id: "news-물리식-기반-인공지능을-활용하여-gr-19-티타늄-합금의-고온-성형성을-예측한-연구가-journal-of-materials-research-and-technology에-게재되었습니다",
          title: '물리식 기반 인공지능을 활용하여 Gr. 19 티타늄 합금의 고온 성형성을 예측한 연구가 Journal...',
          description: "",
          section: "News",},{id: "news-이성호-박사과정-학생이-추계-대한금속-재료학회에서-학생구두발표-우수상을-수상하였습니다-축하합니다",
          title: '이성호 박사과정 학생이 추계 대한금속·재료학회에서 학생구두발표 우수상을 수상하였습니다. 축하합니다!',
          description: "",
          section: "News",},{id: "news-전류펄스의-열-효과와-비열-효과를-분리하여-분석할-수-있는-독창적-방법론에-대한-연구가-journal-of-magnesium-and-alloys에-게재되었습니다",
          title: '전류펄스의 열 효과와 비열 효과를 분리하여 분석할 수 있는 독창적 방법론에 대한 연구가...',
          description: "",
          section: "News",},{id: "news-github-기반으로-제작된-새로운-연구실-홈페이지가-공개되었습니다",
          title: 'GitHub 기반으로 제작된 새로운 연구실 홈페이지가 공개되었습니다.',
          description: "",
          section: "News",},{id: "news-mg-y-cu-ni-lpso-합금에서-y-함량이-재료-성능에-미치는-영향에-대해-연구한-결과가-journal-of-materials-research-and-technology에-게재되었습니다",
          title: 'Mg-Y-Cu-Ni LPSO 합금에서 Y 함량이 재료 성능에 미치는 영향에 대해 연구한 결과가 Journal...',
          description: "",
          section: "News",},{id: "news-jma에-게재된-t-type-시편-설계-연구가-pnu-research-뉴스로-보도되었습니다",
          title: 'JMA에 게재된 T-type 시편 설계 연구가 PNU Research 뉴스로 보도되었습니다.',
          description: "",
          section: "News",},{id: "news-이태경-교수님이-부산대학교-공과대학-우수연구자상을-수상하셨습니다-2020년-2023년에-이어-세-번째-수상입니다",
          title: '이태경 교수님이 부산대학교 공과대학 우수연구자상을 수상하셨습니다. 2020년, 2023년에 이어 세 번째 수상입니다.',
          description: "",
          section: "News",},{id: "news-α-mg-합금-압연재의-집합조직이-통전-이방성에-미치는-영향을-규명한-결과가-metals-and-materials-international에-게재되었습니다",
          title: 'α-Mg 합금 압연재의 집합조직이 통전 이방성에 미치는 영향을 규명한 결과가 Metals and Materials...',
          description: "",
          section: "News",},{id: "news-인공지능을-활용하여-저주기-피로-수명을-예측-및-해석하는-새로운-방법론이-journal-of-magnesium-and-alloys에-게재되었습니다",
          title: '인공지능을 활용하여 저주기 피로 수명을 예측 및 해석하는 새로운 방법론이 Journal of Magnesium...',
          description: "",
          section: "News",},{id: "news-자동화-프로그램을-통해-구성방정식-매개변수를-최적화하여-티타늄-합금의-고온-변형-거동을-보다-정확하게-예측한-연구가-대한금속재료학회지에-게재되었습니다",
          title: '자동화 프로그램을 통해 구성방정식 매개변수를 최적화하여 티타늄 합금의 고온 변형 거동을 보다 정확하게...',
          description: "",
          section: "News",},{id: "news-이태경-교수님이-4월부터-일본-kyushu-university의-campus-asia-plus-eest-교수를-겸임하시게-되었습니다",
          title: '이태경 교수님이 4월부터 일본 Kyushu University의 CAMPUS Asia Plus EEST 교수를 겸임하시게 되었습니다....',
          description: "",
          section: "News",},{id: "news-이태경-교수님이-국제학술지-journal-of-magnesium-and-alloys로부터-outstanding-reviewer-award를-수상하셨습니다",
          title: '이태경 교수님이 국제학술지 Journal of Magnesium and Alloys로부터 Outstanding Reviewer Award를 수상하셨습니다.',
          description: "",
          section: "News",},{id: "news-이태경-교수님이-world-s-top-2-scientists-최신-명단에-등재되셨습니다-이-목록은-스탠포드대학이-개발한-복합지표를-전-세계-연구자에게-적용하여-elsevier에서-매년-발간합니다-해당-내용은-부산대학교-홍보지-문창대-의-개교-80주년-특집호에-소개되었습니다",
          title: '이태경 교수님이 World’s Top 2% Scientists 최신 명단에 등재되셨습니다. 이 목록은 스탠포드대학이 개발한...',
          description: "",
          section: "News",},{id: "news-레이저-조사-방향에-따른-이방성을-규명한-연구가-journal-of-materials-research-and-technonlogy에-게재되었습니다",
          title: '레이저 조사 방향에 따른 이방성을 규명한 연구가 Journal of Materials Research and Technonlogy에...',
          description: "",
          section: "News",},{id: "news-인공지능-모델-deeponet을-활용하여-티타늄-합금의-초탄성을-해석한-연구가-journal-of-materials-research-and-technonlogy에-게재되었습니다",
          title: '인공지능 모델 DeepONet을 활용하여 티타늄 합금의 초탄성을 해석한 연구가 Journal of Materials Research...',
          description: "",
          section: "News",},{id: "news-선변형된-az31-마그네슘-합금의-통전이방성-원리를-준실시간-관측을-활용하여-규명한-연구가-journal-of-magnesium-and-alloys에-게재되었습니다",
          title: '선변형된 AZ31 마그네슘 합금의 통전이방성 원리를 준실시간 관측을 활용하여 규명한 연구가 Journal of...',
          description: "",
          section: "News",},{id: "news-고속-투사체가-마그네슘-장갑재를-관통할-때-관여하는-이방성-원리를-밝혀낸-연구가-journal-of-magnesium-and-alloys에-게재되었습니다",
          title: '고속 투사체가 마그네슘 장갑재를 관통할 때 관여하는 이방성 원리를 밝혀낸 연구가 Journal of...',
          description: "",
          section: "News",},{id: "news-이태경-교수님이-2026년도-world-s-top-2-scientists-명단에-등재되셨습니다-이-명단은-스탠포드대학이-개발한-복합지표를-전-세계-연구자에게-적용하여-elsevier에서-매년-발간하는-것으로-교수님은-2023년부터-현재까지-4년-연속으로-등재를-유지하고-계십니다",
          title: '이태경 교수님이 2026년도 World’s Top 2% Scientists 명단에 등재되셨습니다. 이 명단은 스탠포드대학이 개발한...',
          description: "",
          section: "News",},{id: "news-medem이-lg전자-hs-사업본부와-새로운-연구-계약을-체결하였습니다-향후-2년간-lg전자-제품에-특화된-주조해석-기술을-개발하고-제품-설계를-지원할-예정입니다",
          title: 'MEDEM이 LG전자 HS 사업본부와 새로운 연구 계약을 체결하였습니다. 향후 2년간 LG전자 제품에 특화된...',
          description: "",
          section: "News",},{id: "news-동적재료모델의-수학적-구조를-변경하여-고온-성형성-예측-성능을-개선한-연구가-journal-of-materials-research-and-technonlogy에-게재되었습니다",
          title: '동적재료모델의 수학적 구조를 변경하여 고온 성형성 예측 성능을 개선한 연구가 Journal of Materials...',
          description: "",
          section: "News",},{id: "profiles-taein-kong",
          title: 'Taein Kong',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/001_Taein_Kong/";
            },},{id: "profiles-byung-je-kwak",
          title: 'Byung Je Kwak',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/002_ByungJe_Kwak/";
            },},{id: "profiles-in-su-kim",
          title: 'In-Su Kim',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/003_In-Su_Kim/";
            },},{id: "profiles-이명재",
          title: '이명재',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/004_Myoungjae_Lee/";
            },},{id: "profiles-유진영",
          title: '유진영',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/005_Jinyeong_Yu/";
            },},{id: "profiles-배민화",
          title: '배민화',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/006_MinHwa_Bae/";
            },},{id: "profiles-천세호",
          title: '천세호',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/007_Seho_Cheon/";
            },},{id: "profiles-오승준",
          title: '오승준',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/008_SeungJun_Oh/";
            },},{id: "profiles-ma-ying",
          title: 'Ma, Ying',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/009_YingMa/";
            },},{id: "profiles-강태진",
          title: '강태진',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/010_Tae-Jin_Kang/";
            },},{id: "profiles-이현진",
          title: '이현진',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/011_HyeonJin_Lee/";
            },},{id: "profiles-황슬기",
          title: '황슬기',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/012_SeulGi_Hwang/";
            },},{id: "profiles-이성호",
          title: '이성호',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/013_SeongHo_Lee/";
            },},{id: "profiles-김민섭",
          title: '김민섭',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/014_Minseob_Kim/";
            },},{id: "profiles-문무성",
          title: '문무성',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/015_MooSeong_Mun/";
            },},{id: "profiles-변수정",
          title: '변수정',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/016_Sujeong_Byun/";
            },},{id: "profiles-김지우",
          title: '김지우',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/017_JiWoo_Kim/";
            },},{id: "profiles-박동준",
          title: '박동준',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/018_DongJune_Park/";
            },},{id: "profiles-송종한",
          title: '송종한',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/019_JongHan_Song/";
            },},{id: "profiles-이승엽",
          title: '이승엽',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/020_SeungYeop_Lee/";
            },},{id: "profiles-이정훈",
          title: '이정훈',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/021_JeonghoonLee/";
            },},{id: "profiles-이진규",
          title: '이진규',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/022_Jingyu_Lee/";
            },},{id: "profiles-김성원",
          title: '김성원',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/023_Sungwon_Kim/";
            },},{id: "profiles-이수정",
          title: '이수정',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/024_Sujeong_Lee/";
            },},{id: "profiles-윤재원",
          title: '윤재원',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/025_Jaewon_Yun/";
            },},{id: "profiles-권용준",
          title: '권용준',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/027_Yongjun_Kwon/";
            },},{id: "profiles-장대웅",
          title: '장대웅',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/028_Daewoong_Jang/";
            },},{id: "profiles-유진영",
          title: '유진영',
          description: "",
          section: "Profiles",handler: () => {
              window.location.href = "/profiles/999_Jinyeong_Yu/";
            },},{id: "projects-타이타늄-합금-형단조-공정용-프리폼-설계-및-특성평가",
          title: '타이타늄 합금 형단조 공정용 프리폼 설계 및 특성평가',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/001_project/";
            },},{id: "projects-고강도-고인성-mg-봉재-제조를-위한-통전공형압연-신기술-개발",
          title: '고강도/고인성 Mg 봉재 제조를 위한 통전공형압연 신기술 개발',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/002_project/";
            },},{id: "projects-조선-해양플랜트-열교환기용-cp-ti의-스마트-가열-신기술-개발",
          title: '조선·해양플랜트 열교환기용 CP-Ti의 스마트 가열 신기술 개발',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/003_project/";
            },},{id: "projects-통합소재설계법을-활용한-적층제조-기반-생체소재용-ti-신소재-및-조형체-개발",
          title: '통합소재설계법을 활용한 적층제조 기반 생체소재용 Ti 신소재 및 조형체 개발',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/004_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-소재-분석-및-특정",
          title: '◼︎◼︎◼︎◼︎◼︎ 소재 분석 및 특정',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/005_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-종류-및-특성-파악",
          title: '◼︎◼︎◼︎◼︎◼︎ 종류 및 특성 파악',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/006_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-부품-파괴-원인-분석",
          title: '◼︎◼︎◼︎◼︎◼︎ 부품 파괴 원인 분석',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/007_project/";
            },},{id: "projects-︎-︎-︎-︎-︎를-위한-피로특성-분석",
          title: '◼︎◼︎◼︎◼︎◼︎를 위한 피로특성 분석',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/008_project/";
            },},{id: "projects-인공지능-제어-펄스를-활용한-mg합금의-미세조직-최적화-및-자가-치유-기술",
          title: '인공지능 제어 펄스를 활용한 Mg합금의 미세조직 최적화 및 자가 치유 기술',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/009_project/";
            },},{id: "projects-︎-︎-︎-︎-︎을-위한-피로물성-확보-및-기법연구",
          title: '◼︎◼︎◼︎◼︎◼︎을 위한 피로물성 확보 및 기법연구',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/010_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-밸브-파손-및-피로-예측",
          title: '◼︎◼︎◼︎◼︎◼︎ 밸브 파손 및 피로 예측',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/011_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-피로물성-확보-및-︎-︎-︎-︎-︎-개발-연구",
          title: '◼︎◼︎◼︎◼︎◼︎ 피로물성 확보 및 ◼︎◼︎◼︎◼︎◼︎ 개발 연구',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/012_project/";
            },},{id: "projects-1250mpa급-고비강도-타이타늄합금-대형-블레이드-제조기술-개발",
          title: '1250MPa급 고비강도 타이타늄합금 대형 블레이드 제조기술 개발',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/013_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-대상-조직-연계-물성-d-b-구축",
          title: '◼︎◼︎◼︎◼︎◼︎ 대상 조직 연계 물성 D/B 구축',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/014_project/";
            },},{id: "projects-︎-︎-︎-︎-︎",
          title: '◼︎◼︎◼︎◼︎◼︎',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/015_project/";
            },},{id: "projects-부산-울산-지역에너지-클러스터-인력양성",
          title: '부산·울산 지역에너지 클러스터 인력양성',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/016_project/";
            },},{id: "projects-청정에너지-융합-발전-융합대학원",
          title: '청정에너지 융합 발전 융합대학원',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/017_project/";
            },},{id: "projects-해외수요-대응-15mw-이상급-초대형-해상풍력발전용-고청정-잉곳-및-seamless-ring-단조품-제조기술-개발",
          title: '해외수요 대응 15MW 이상급 초대형 해상풍력발전용 고청정 잉곳 및 Seamless Ring 단조품 제조기술...',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/018_project/";
            },},{id: "projects-금속3d프린팅-기반-열방호-소재-특화연구실-실제-운용환경에서의-금속-3d-프린팅-부품-적용성-평가",
          title: '금속3D프린팅 기반 열방호 소재 특화연구실 / 실제 운용환경에서의 금속 3D 프린팅 부품 적용성...',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/019_project/";
            },},{id: "projects-지역원자력산업-기반-에너지기술공유대학",
          title: '지역원자력산업 기반 에너지기술공유대학',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/020_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-설계용-︎-︎-︎-︎-︎",
          title: '◼︎◼︎◼︎◼︎◼︎ 설계용 ◼︎◼︎◼︎◼︎◼︎',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/021_project/";
            },},{id: "projects-차세대-︎-︎-︎-︎-︎-연구",
          title: '차세대 ◼︎◼︎◼︎◼︎◼︎ 연구',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/022_project/";
            },},{id: "projects-디퓨전커플-기반-하이스루풋-실험과-인공지능을-결합한-차세대-합금-설계법-개발",
          title: '디퓨전커플 기반 하이스루풋 실험과 인공지능을 결합한 차세대 합금 설계법 개발',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/023_project/";
            },},{id: "projects-︎-︎-︎-︎-︎",
          title: '◼︎◼︎◼︎◼︎◼︎',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/024_project/";
            },},{id: "projects-︎-︎-︎-︎-︎-주조해석-검증-및-설계-가이드라인-개발",
          title: '◼︎◼︎◼︎◼︎◼︎ 주조해석 검증 및 설계 가이드라인 개발',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/025_project/";
            },},{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-1589-3900", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Oha_H-oAAAAJ", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=55386632500", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
