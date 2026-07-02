/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/blog/2018/09/07/typora-vue-theme-zhu-ti-jie-shao/index.html","7822b7fe5e040f0f534c1f5b5e1265f8"],["/blog/2022/03/11/zhuang-shi-qi-1/index.html","0b4d086310b7c2555fd71fc851ff5341"],["/blog/2022/03/11/zhuang-shi-qi-2/index.html","62406ad8af51d3f3f1feaebb816614d1"],["/blog/2022/06/26/book/index.html","e16696d86c9035fea726975889fdefaf"],["/blog/2022/06/26/paper/index.html","9d508dab0e34d915d9fbf5ecf29a3317"],["/blog/2022/06/26/postname/index.html","4063be218f4f85e1ef2c650ea0f16c9c"],["/blog/2022/06/26/test/1656170529448.png","c613fbd6f7fadb8e65fdae620d89d277"],["/blog/2022/06/26/test/1656170968719.png","891ea5f9186f889adef7b215d9be9948"],["/blog/2022/06/26/test/1656170975609.png","c613fbd6f7fadb8e65fdae620d89d277"],["/blog/2022/06/26/test/1656171152326.png","c613fbd6f7fadb8e65fdae620d89d277"],["/blog/2022/06/26/test/index.html","3eb5965539df1a9460a46da80c73edcb"],["/blog/2022/06/27/markdown-establish-table/index.html","0cc1ba3d1fa950cef24c5bb2c0fc7efc"],["/blog/2022/06/27/python-multithreading/index.html","7eac45011452aed929694ff6014ab4a1"],["/blog/2022/06/27/shi-ci-chuang-zuo/index.html","cacaf940966461adfad9e1484fff11ad"],["/blog/2022/06/27/xing-qu-yu-ji-neng-fu-ben/index.html","928f3c1c607a19cb4403ab43e69a3f5b"],["/blog/2022/06/27/xing-qu-yu-ji-neng/index.html","5fc046e6684fd7035b8d32b2497b10ac"],["/blog/2022/06/29/helloqin/index.html","704cb279ac42326d2da6335b0ad52671"],["/blog/2022/07/12/di-01-zhang-zhun-bei-gong-zuo/index.html","7d47bf497ce71daa5d82852bec11e570"],["/blog/2022/07/12/di-02-zhang-python-yu-fa-ji-chu-ipython-he-jupyter-notebooks/index.html","88b613028f78af93046b63356c5b9ddc"],["/blog/2022/07/12/di-03-zhang-python-de-shu-ju-jie-gou-han-shu-he-wen-jian/index.html","0c16a780d86ebd98c5a5ad14e1631778"],["/blog/2022/07/12/di-04-zhang-numpy-ji-chu-shu-zu-he-shi-liang-ji-suan/index.html","80b63eab6ceb8cb7f24c092831174ca4"],["/blog/2022/07/12/di-05-zhang-pandas-ru-men/index.html","10a7527327736e8ecd8ce2b10fbbac3c"],["/blog/2022/07/12/di-06-zhang-shu-ju-jia-zai-cun-chu-yu-wen-jian-ge-shi/index.html","1dd5293f76f4f37299edb969058bfd27"],["/blog/2022/07/12/di-07-zhang-shu-ju-qing-xi-he-zhun-bei/index.html","fd3ee558a3a3c24756887ca226313b7e"],["/blog/2022/07/12/di-08-zhang-shu-ju-gui-zheng-ju-he-he-bing-he-chong-su/index.html","715eddd0a61770812dd4e0fa679a5446"],["/blog/2022/07/12/di-09-zhang-hui-tu-he-ke-shi-hua/index.html","791097b084043429700fdab3aa96edc1"],["/blog/2022/07/12/di-10-zhang-shu-ju-ju-he-yu-fen-zu-yun-suan/index.html","c9a5d01f7c73eaee189fd84bd410d88c"],["/blog/2022/07/12/di-11-zhang-shi-jian-xu-lie/index.html","f9bf81a815ea84938032b7f44f79a65a"],["/blog/2022/07/12/di-12-zhang-pandas-gao-ji-ying-yong/index.html","e2b0fdffb0d68206d0e0ac2d4f5def89"],["/blog/2022/07/12/di-13-zhang-python-jian-mo-ku-jie-shao/index.html","4af10450991e62e6306ffb1e9ad269a8"],["/blog/2022/07/12/di-14-zhang-shu-ju-fen-xi-an-li/index.html","ab8b7bffb2838346aac332b4b0916ac0"],["/blog/2022/07/12/fu-lu-a-numpy-gao-ji-ying-yong/index.html","df0259d314b5ef0b5708c13c7ccbd118"],["/blog/2022/07/12/fu-lu-b-geng-duo-guan-yu-ipython-de-nei-rong-wan/index.html","84653e14169ea2aed778406e8e373670"],["/blog/2022/07/12/python3/index.html","fd1ea497cb76cdebdba3a0947c5cf9eb"],["/blog/2022/07/12/python4/index.html","c944208773119bf4b1cc8720cc859715"],["/blog/2022/07/12/shell-bian-liang/index.html","12144785a714a47f02904a5f5a1944c8"],["/blog/2023/08/20/hello-world-fu-ben/index.html","461a0c62665231096dafe306551ea607"],["/blog/2023/08/20/hello-world/index.html","404581738d61bd9ebe48ee4008b7a6e4"],["/blog/2023/08/20/lizi2-2/index.html","bf5f40c961224a2288573b78c26589cd"],["/blog/2023/08/20/test-figure/index.html","6b9296bfe06aed0ef22961d41be9d981"],["/blog/404/index.html","dccdb2f9b4954844b51fb81a4b7523e7"],["/blog/Research/index.html","6978d916c5a4e4311f7692759d0b47d6"],["/blog/Resume/Python-Multithreading.html","4a23e4392f6068d14ed7ffb78f4bb02b"],["/blog/Resume/index.html","6a23d67bcdd5094c33787622e235502a"],["/blog/about/index.html","1cb989ff984c46e5b95ef9a228d56213"],["/blog/archives/2018/09/index.html","ce6f07736a7bbecea7523c29318c235a"],["/blog/archives/2018/index.html","11a6dce46e8f60987fe37dccae5a1e51"],["/blog/archives/2022/03/index.html","feff29f9fc50c27643d8e5d9eb7ae991"],["/blog/archives/2022/06/index.html","c2853d7c6178ac0d6e5c3d71fc66f092"],["/blog/archives/2022/07/index.html","3b9748b54ef951c013bb62d54312e477"],["/blog/archives/2022/07/page/2/index.html","2a27d5c77da89f2d75cbdaa15da4b2b9"],["/blog/archives/2022/index.html","1051268c2712b738018881e2a5290f65"],["/blog/archives/2022/page/2/index.html","2f5028139e3da1160a130bcb6c7c46d1"],["/blog/archives/2022/page/3/index.html","41375dc42bdfbaf14b7086762740e846"],["/blog/archives/2023/08/index.html","ae4e1c76560ad975ac46e70d61b38dc4"],["/blog/archives/2023/index.html","d03853606b13a81cb91d89189ec222c3"],["/blog/archives/index.html","8a27f667054bf3f2afb1426b3e7b91ec"],["/blog/archives/page/2/index.html","ca7ea43529ab236f35cc189ca7913a4d"],["/blog/archives/page/3/index.html","ce568ea47f8f9caac8ff2b2b7872cb9c"],["/blog/asset/eb000246c28bd59257e86db29bed6ea.jpg","16315f6dad3ab2ef0f442599be8734f8"],["/blog/asset/galleries/index.html","3c067d11b71dc4561306a22e314d8d8a"],["/blog/asset/motto.jpg","6513fad0eb8349853ca07ca2b45fca8b"],["/blog/asset/电脑1.jpg","1cb380560575e7e4a77fc6746206beee"],["/blog/asset/电脑2.jpg","9a8e6960b54a0ad2ba355706ff2224ad"],["/blog/asset/简历/888_页面_1.jpg","8f3c9f6a5411e4caa377250cbab866c3"],["/blog/asset/简历/888_页面_1.png","6b2fa9e21056f8ff96a51bb08770e84d"],["/blog/asset/简历/888_页面_3.jpg","903a933ade65050b4ff50261f7d93c78"],["/blog/asset/简历/888_页面_3.png","ee42524a0d5d5f02ec29691d75f6abb1"],["/blog/asset/简历/888_页面_4.jpg","292477159c6711f12816e4b99cc6002a"],["/blog/asset/简历/888_页面_4.png","01011ccd7d8825bc94890ffbb297862a"],["/blog/asset/简历/刘俊个人简历_page-0001.jpg","26aa9e91ca9c2fddb888f8d8400389b4"],["/blog/asset/简历/刘俊个人简历_page-0002.jpg","3c3a1a537a1bac4ba397cf164ef9c120"],["/blog/asset/简历/刘俊个人简历_page-0003.jpg","bcf296e566047fa0c00a9c4716dc23d9"],["/blog/asset/简历/刘俊个人简历_page-0004.jpg","70b5f94598821141497e75e17075135e"],["/blog/asset/简历/刘俊个人简历_page-0005.jpg","d63cd9863f6bad7e5abd11a17db40d77"],["/blog/asset/简历/刘俊个人简历_page-0006.jpg","f528a6a1423145905583ba4616a4727e"],["/blog/asset/简历/刘俊个人简历_page-0007.jpg","c9696751a08a4dafdcfa1173b1a807b0"],["/blog/asset/简历/刘俊个人简历_page-0008.jpg","3b908af1c123e80be91e14238f1606bf"],["/blog/asset/简历/刘俊个人简历_page-0009.jpg","7d153e300a4b9a3d3a747fe0634437f3"],["/blog/asset/简历/刘俊个人简历_page-0010.jpg","27462b1b653580b6d71d1244687e5e9b"],["/blog/asset/简历/刘俊个人简历_page-0011.jpg","abe025dc32fd101f6f954973921b012b"],["/blog/asset/简历/刘俊个人简历_page-0012.jpg","50f26e43c842ade85dca4b8cd8474d2c"],["/blog/asset/简历/刘俊个人简历_page-0013.jpg","1eb050c47055fa7be91692831b125c91"],["/blog/asset/诗词1.jpg","1dfac750f127eb506ad5c8f9e5e80a0d"],["/blog/asset/诗词2.jpg","7f334e20931ebe5ce891355fd94094ba"],["/blog/categories/Diary/Games/index.html","22ee44c874774ec2187dafb44ea3236c"],["/blog/categories/Diary/PlayStation/index.html","f0eea71568e7c6d911c2eaf315308757"],["/blog/categories/Diary/index.html","8337a5af34cb6dd6119f880660b5e2fe"],["/blog/categories/Life/index.html","72f57bd13203816b95a05405e31aadf3"],["/blog/categories/Linux/index.html","7220ea193b9b98af7a29b5c46ffbc237"],["/blog/categories/index.html","1c6e18cd4c20a773549a50aea390a62f"],["/blog/categories/python/index.html","6b2a2492a62b2733ca2764fd022a80ba"],["/blog/categories/python/page/2/index.html","5e481b30d34a0c96a466f6514899071b"],["/blog/categories/python/学习/index.html","da157805ebf00f47bd032dbfa682814d"],["/blog/categories/兴趣与技能/index.html","d117466b709638432ff46216e04330fb"],["/blog/categories/学习/index.html","74e87a2a46ed9d447005fe97fe59275a"],["/blog/categories/科研/index.html","063c722ebe941c4f41569d4a9f12a071"],["/blog/categories/诗词创作/index.html","919a6b45fe571fdd9b9ca8cae5d7e09b"],["/blog/contact/index.html","4b7a6840e39ace6e57c9d921f9b5f530"],["/blog/css/barrager.css","c3faa9826b45bdd738e401f0a9c4192f"],["/blog/css/bb.css","a13497fcf67377687248cad43633417c"],["/blog/css/gallery.css","995e260b3cd2e85de9f9892b11239361"],["/blog/css/gitment.css","dcd15488193705c273213e72e5ebb7ce"],["/blog/css/matery.css","ef7944e8f33588d03638e3ca690ef6f5"],["/blog/css/my-gitalk.css","3de42b649a2216cc9bbee350cde6a7e0"],["/blog/css/my.css","c4ad2103f0a537e360bd16650e547b22"],["/blog/favicon.png","bb44feefd80d6541316f0a21cb5cb824"],["/blog/friends/index.html","27ec84c4ff079dcc2a8ca9d4bd92fb65"],["/blog/galleries/index.html","fec28d52b3c3a617f89c41ef5450e7dc"],["/blog/images/0.jpg","f751cba3a4cd6381611bb4ec97d35e77"],["/blog/images/1.jpg","d440f1a8faa3af050511b79ae30a10b0"],["/blog/images/10.jpg","daaa0bfde5bade9fd47a9828a89c1044"],["/blog/images/11.jpg","c613fbd6f7fadb8e65fdae620d89d277"],["/blog/images/12.jpg","df9abf1fa933cee751d211828c35e4f5"],["/blog/images/13.jpg","677c90f32232dd162b9c504ff176b100"],["/blog/images/14.jpg","891ea5f9186f889adef7b215d9be9948"],["/blog/images/15.jpg","3cf1acc3d317690beae0520a1e606b30"],["/blog/images/16.jpg","403a5973092edf7b1fc9cfb809ed4b05"],["/blog/images/17.jpg","a88c2a1cc175f75b8b60f3224026b4de"],["/blog/images/18.jpg","d8104647c594f21438cbc17331c57025"],["/blog/images/19.jpg","86258814e4374b85adac9bd8235ad110"],["/blog/images/2.jpg","d2f7104d393ee322de0cba7313eddf74"],["/blog/images/20.jpg","0ec7a7cc344f3d47dbc556ea312a365f"],["/blog/images/21.jpg","7202402f259237ea1f3f6bb82d208888"],["/blog/images/22.jpg","6b1b1da789eecd376a5e6843314f26ad"],["/blog/images/23.jpg","95ea042be75c28794ddca649388ad3c7"],["/blog/images/24.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/blog/images/25.jpg","306003d8042084347393c395cf75c56d"],["/blog/images/26.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/blog/images/27.jpg","4cce4149d398bae2604996c73b6ca8cf"],["/blog/images/28.jpg","268d17eb58cd014f6763a21bf0dd95cd"],["/blog/images/29.jpg","5cafd4bf02f4f755df8a890a411cdcb3"],["/blog/images/3.jpg","afcee76cc47ff729c484202e201cafd4"],["/blog/images/30.jpg","8f21741323b67ca21fcbd740ad921898"],["/blog/images/31.jpg","7eb8adb53ad6f13ab75856fd33d046ea"],["/blog/images/32.jpg","e7699760a5c8f2213077ced4526e9734"],["/blog/images/33.jpg","08d1f3ca19ce285bb3ea6fde68e50bef"],["/blog/images/34.jpg","a7e59e3f9f8416613b720d64812c3797"],["/blog/images/35.jpg","8abfe5f50f26b9e1454f566f70048b8b"],["/blog/images/36.jpg","d4702786d6babe71f73f40d23443744b"],["/blog/images/37.jpg","ee60d58f83933dfc1ac8e756bb009239"],["/blog/images/38.jpg","0eaa28b155e5cb36465c8956e484ea1d"],["/blog/images/39.jpg","f187773712edf0b8d08a5c503a5c4511"],["/blog/images/4.jpg","ddd80ccca8d84079255bbfbf4244debd"],["/blog/images/40.jpg","1861c741ca70b5dd915d0ab77f1f1060"],["/blog/images/41.jpg","210e101723fb4d3d2b265401c399b5f8"],["/blog/images/42.jpg","341701e964c33cea308cfc020daa8e28"],["/blog/images/43.jpg","65acd3dc07b0f79fb8f145afff7278a3"],["/blog/images/44.jpg","442fc8bbafa23ae28f4ca9507a04dcde"],["/blog/images/45.jpg","f9e38810a14afae00c1ae463caf38066"],["/blog/images/46.jpg","b5a0aa594a0618cfd6ab734ccbc65d12"],["/blog/images/47.jpg","9c2ae5a83d579f919971bd258d1ff46c"],["/blog/images/48.jpg","8aac59005423b76214e25ed1dcefa527"],["/blog/images/5.jpg","eeb46fbd8f9c6999a2f3fbdcf34e8b3e"],["/blog/images/6.jpg","ae4562052cf07bc1912d5fd90e00b2ce"],["/blog/images/7.jpg","af5b8a1b0fbab59e68a69005b2a0eeb7"],["/blog/images/8.jpg","6d9136c0bf542e136dd70a6a7c97521b"],["/blog/images/9.jpg","52e8f9aca543d2d4838c14bce33ecee1"],["/blog/index.html","db6de3c7d8493ac4a8eaa8a761f9722f"],["/blog/interests_and_skills/index.html","0ceaeb8cd71e75b85db04cf589a91927"],["/blog/js/crypto-js.js","60ab5dbd46dfa34dfef3c1548a22a978"],["/blog/js/gallery-encrypt.js","84a2c90b15a9313ca9a29ef49e70ba3d"],["/blog/js/jquery.barrager.js","1c84c8e84cd2f94bdb222c75f0638bb6"],["/blog/js/matery.js","c2d4306a24948ffd6f7f853449c2e44b"],["/blog/js/search.js","7eca48f0950d5e0a2e04b65964c34d2f"],["/blog/libs/animate/animate.min.css","178b651958ceff556cbc5f355e08bbf1"],["/blog/libs/aos/aos.css","04140612fb8b418cda27dee6ecf61042"],["/blog/libs/aos/aos.js","9cc58a148779953a5ebe9360d6cf978c"],["/blog/libs/aplayer/APlayer.min.css","fbe994054426fadb2dff69d824c5c67a"],["/blog/libs/aplayer/APlayer.min.js","8f1017e7a73737e631ff95fa51e4e7d7"],["/blog/libs/aplayer/Meting.min.js","c0e989e618a2c6f90f59fa1822941d75"],["/blog/libs/awesome/css/all.css","fe11a3a32db7284d920063f21e7d3777"],["/blog/libs/awesome/css/all.min.css","dfb8fc36e102730fddf78b5494eb0035"],["/blog/libs/awesome/webfonts/fa-brands-400.ttf","0fbfc862056bad982c93ba51460e31d9"],["/blog/libs/awesome/webfonts/fa-regular-400.ttf","35307505c129ab1f9173f7917b50756f"],["/blog/libs/awesome/webfonts/fa-solid-900.ttf","ffc89d3ea2e2c3ba295689305f91ca78"],["/blog/libs/awesome/webfonts/fa-v4compatibility.ttf","4bde6a62454b669bb0ce0448491a71d7"],["/blog/libs/background/canvas-nest.js","a62fd97db8d4bce3a5e30406831e398d"],["/blog/libs/background/ribbon-dynamic.js","eb6e9d5f62d717fa62445227883dc7b7"],["/blog/libs/background/ribbon-refresh.min.js","6692e63df52b5230e673fc0a3aea5534"],["/blog/libs/background/ribbon.min.js","52d83827dd2784a3d41b65694a6534e5"],["/blog/libs/codeBlock/codeBlockFuction.js","1f379c32001349805cb987371cfccd1a"],["/blog/libs/codeBlock/codeCopy.js","efa20c294ac279ca9c5a55e4299b80be"],["/blog/libs/codeBlock/codeLang.js","dc4533be151964237f2a0006db27e5fa"],["/blog/libs/codeBlock/codeShrink.js","ae277c5d8f8336fce64f89203b926d19"],["/blog/libs/cryptojs/crypto-js.min.js","a39fc84fa7659e1d898bbcddf20aa989"],["/blog/libs/dplayer/DPlayer.min.css","31ac9b1a5a7f018dcc9a0e0f66261c08"],["/blog/libs/dplayer/DPlayer.min.js","472552604f19815d0a634bd3d953171e"],["/blog/libs/echarts/echarts.min.js","b4af19a834bf7cd6435dd8e1ad24cc90"],["/blog/libs/fancybox/fancybox.js","49a6b4d019a934bcf83f0c397eba82d8"],["/blog/libs/fancybox/jquery.fancybox.css","a2d42584292f64c5827e8b67b1b38726"],["/blog/libs/gitalk/gitalk.css","8476031a633732dff9875feae0890070"],["/blog/libs/gitalk/gitalk.min.js","7152eaccbb4bfa6333e19971960018e9"],["/blog/libs/gitment/gitment-default.css","46f304e637384c546f25b5ad90f0fe5a"],["/blog/libs/gitment/gitment.js","2d64177544df22f08ccc1c86fc181e0e"],["/blog/libs/instantpage/instantpage.js","47fcedd7bba8eb1ad3b035c8727f06b5"],["/blog/libs/jqcloud/jqcloud-1.0.4.min.js","b5b4d1002ff256e9bed2b339f572dedc"],["/blog/libs/jqcloud/jqcloud.css","978ed746c5673321fba8401ed6a536ac"],["/blog/libs/jquery/jquery-3.6.0.min.js","8fb8fee4fcc3cc86ff6c724154c49c42"],["/blog/libs/justifiedGallery/justifiedGallery.min.css","0eb3894f1fb48fbc54fbd2072b4372f8"],["/blog/libs/justifiedGallery/justifiedGallery.min.js","f12e15ba020d049ba166af44960051c9"],["/blog/libs/lightGallery/css/lightgallery.min.css","0ecaf59cd1b7e19f2a7b34683d32068c"],["/blog/libs/lightGallery/fonts/lg.svg","2ec2cb2199d4d881e6a6ad86690f6add"],["/blog/libs/lightGallery/fonts/lg.ttf","f4292655f93dd12d9b8e4fc067ef2489"],["/blog/libs/lightGallery/fonts/lg.woff","1fbfd4bcffccb94e8e8a5ea70616b296"],["/blog/libs/lightGallery/img/loading.gif","bbdac9cda255c54bfd809110aff87898"],["/blog/libs/lightGallery/img/video-play.png","d672259b56b5dd1abdff3a98d87864e8"],["/blog/libs/lightGallery/img/vimeo-play.png","a951123e4f7cb5d037a6a872f001a8af"],["/blog/libs/lightGallery/img/youtube-play.png","6267452d4f9c32c7550cec6587f985d3"],["/blog/libs/lightGallery/js/lightgallery-all.min.js","b4705ab663a9555d29fa69a3cf6bec0b"],["/blog/libs/masonry/masonry.pkgd.min.js","520e46df77727aaf3d5e799ef241be02"],["/blog/libs/materialize/materialize.min.css","3a5681d6939e48ba5038fbf8f9f244a2"],["/blog/libs/materialize/materialize.min.js","87d84bf8b4cc051c16092d27b1a7d9b3"],["/blog/libs/mermaid/mermaid.min.css","5e9cbdf9d18097fc1d4649670a5be633"],["/blog/libs/mermaid/mermaid.min.js","ded87f243544923cd210927ca94ab13c"],["/blog/libs/minivaline/MiniValine.js","bb0f8ed46503472ce77575f9db9dda93"],["/blog/libs/others/TencentCaptcha.js","628af9af35fd7579c1b5f481f7a77aa0"],["/blog/libs/others/busuanzi.pure.mini.js","4c9a89414b97bb2053ccc7cb83c83b6e"],["/blog/libs/others/clicklove.js","6a3861c11c04010dd4de27c162cb8a83"],["/blog/libs/others/sakura-half.js","d1cccaec887352d5fff341f873ee0210"],["/blog/libs/others/sakura-reduce.js","c86b1fe1a4f144ec4784b13b17821869"],["/blog/libs/others/sakura-small.js","d9a110e05f736ef48c93f05b45edd397"],["/blog/libs/others/sakura.js","cb6251075cc14487276119b508cd68bf"],["/blog/libs/others/snow.js","f320c79941e71f888b78084d8041e8d9"],["/blog/libs/others/star.js","27343eec730d8dc904e90c898ee84824"],["/blog/libs/prism/prism.min.css","4b60600e667d6e9c12c09847efad9212"],["/blog/libs/prism/prism.min.js","c5836472f4637c9b4ab02b6f4eaf0bae"],["/blog/libs/scrollprogress/scrollProgress.min.js","63212ebfb10736224d44bcda8a155278"],["/blog/libs/share/css/share.min.css","a5d28161d70468ec2378da676284a34f"],["/blog/libs/share/fonts/iconfont.eot","e83ffaa95463f987abe5db5bbbe303cc"],["/blog/libs/share/fonts/iconfont.svg","6b3cbfae255ab1f2c1e8e8bfc80754d4"],["/blog/libs/share/fonts/iconfont.ttf","9ac2cc5ae8616eb50c033525dc14a5eb"],["/blog/libs/share/fonts/iconfont.woff","bf0fc2ec6e2a614635e0ab6e81d059ef"],["/blog/libs/share/js/jquery.share.min.js","044c903516dd20036471d65d5269821c"],["/blog/libs/share/js/social-share.min.js","7d8197222dcdbe0e7e645a605bf76851"],["/blog/libs/tocbot/tocbot.css","e8f0173e7c5216e5359587a88a570b77"],["/blog/libs/tocbot/tocbot.min.js","4d7b1dfb31f74b6d0701cf3120933597"],["/blog/libs/twikoo/twikoo.all.min.js","feefb4c63d8eea58211ef6113d5ef163"],["/blog/libs/typed/typed.js","477fdd6405150093080290d2e8153eac"],["/blog/libs/valine/Valine.min.js","331401bbfbdcceabffa29e3507e00be4"],["/blog/libs/valine/av-min.js","b3a0738d1144660f94741da963c1d268"],["/blog/libs/waline/Waline.min.js","ed6cbbe9d1e40233030635398ed386aa"],["/blog/masterpiece/index.html","30767915c9a33c10274b99663bf29977"],["/blog/medias/avatar.jpg","415de4d5d462d6bd318c09824113e54e"],["/blog/medias/banner/0.jpg","306003d8042084347393c395cf75c56d"],["/blog/medias/banner/1.jpg","9269002d0873d0e0fe9c9384507a0f81"],["/blog/medias/banner/2.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/blog/medias/banner/3.jpg","8c7505b632239a7c4e39f1667c3928b0"],["/blog/medias/banner/4.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/blog/medias/banner/5.jpg","ac669fc927093822996b6bfbafc9c3a0"],["/blog/medias/banner/6.jpg","a939c8c257fad2cf32ff4db949f6d578"],["/blog/medias/barrager/0.png","f5d8318197ffd7ce9aacf308bf186c5e"],["/blog/medias/barrager/1.png","ea244312d1bf53680470f3da4d308bb4"],["/blog/medias/barrager/2.png","50e265a8acfea4b3bafd407dff4ceaba"],["/blog/medias/barrager/close.png","ab45ca050318e57b6559bb3503bc19a1"],["/blog/medias/comment_bg.png","04208f25e34b8f29f072efbb2e212c86"],["/blog/medias/cover.jpg","1253d8cf7abf8e92af47bda2bf61bd84"],["/blog/medias/featureimages/0.jpg","f751cba3a4cd6381611bb4ec97d35e77"],["/blog/medias/featureimages/1.jpg","d440f1a8faa3af050511b79ae30a10b0"],["/blog/medias/featureimages/10.jpg","daaa0bfde5bade9fd47a9828a89c1044"],["/blog/medias/featureimages/11.jpg","c613fbd6f7fadb8e65fdae620d89d277"],["/blog/medias/featureimages/12.jpg","df9abf1fa933cee751d211828c35e4f5"],["/blog/medias/featureimages/13.jpg","677c90f32232dd162b9c504ff176b100"],["/blog/medias/featureimages/14.jpg","891ea5f9186f889adef7b215d9be9948"],["/blog/medias/featureimages/15.jpg","3cf1acc3d317690beae0520a1e606b30"],["/blog/medias/featureimages/16.jpg","403a5973092edf7b1fc9cfb809ed4b05"],["/blog/medias/featureimages/17.jpg","a88c2a1cc175f75b8b60f3224026b4de"],["/blog/medias/featureimages/18.jpg","d8104647c594f21438cbc17331c57025"],["/blog/medias/featureimages/19.jpg","86258814e4374b85adac9bd8235ad110"],["/blog/medias/featureimages/2.jpg","d2f7104d393ee322de0cba7313eddf74"],["/blog/medias/featureimages/20.jpg","0ec7a7cc344f3d47dbc556ea312a365f"],["/blog/medias/featureimages/21.jpg","7202402f259237ea1f3f6bb82d208888"],["/blog/medias/featureimages/22.jpg","6b1b1da789eecd376a5e6843314f26ad"],["/blog/medias/featureimages/23.jpg","95ea042be75c28794ddca649388ad3c7"],["/blog/medias/featureimages/24.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/blog/medias/featureimages/25.jpg","306003d8042084347393c395cf75c56d"],["/blog/medias/featureimages/26.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/blog/medias/featureimages/27.jpg","4cce4149d398bae2604996c73b6ca8cf"],["/blog/medias/featureimages/28.jpg","268d17eb58cd014f6763a21bf0dd95cd"],["/blog/medias/featureimages/29.jpg","5cafd4bf02f4f755df8a890a411cdcb3"],["/blog/medias/featureimages/3.jpg","afcee76cc47ff729c484202e201cafd4"],["/blog/medias/featureimages/30.jpg","8f21741323b67ca21fcbd740ad921898"],["/blog/medias/featureimages/31.jpg","7eb8adb53ad6f13ab75856fd33d046ea"],["/blog/medias/featureimages/32.jpg","e7699760a5c8f2213077ced4526e9734"],["/blog/medias/featureimages/33.jpg","08d1f3ca19ce285bb3ea6fde68e50bef"],["/blog/medias/featureimages/34.jpg","a7e59e3f9f8416613b720d64812c3797"],["/blog/medias/featureimages/35.jpg","8abfe5f50f26b9e1454f566f70048b8b"],["/blog/medias/featureimages/36.jpg","d4702786d6babe71f73f40d23443744b"],["/blog/medias/featureimages/37.jpg","ee60d58f83933dfc1ac8e756bb009239"],["/blog/medias/featureimages/38.jpg","0eaa28b155e5cb36465c8956e484ea1d"],["/blog/medias/featureimages/39.jpg","f187773712edf0b8d08a5c503a5c4511"],["/blog/medias/featureimages/4.jpg","ddd80ccca8d84079255bbfbf4244debd"],["/blog/medias/featureimages/40.jpg","1861c741ca70b5dd915d0ab77f1f1060"],["/blog/medias/featureimages/41.jpg","210e101723fb4d3d2b265401c399b5f8"],["/blog/medias/featureimages/42.jpg","341701e964c33cea308cfc020daa8e28"],["/blog/medias/featureimages/43.jpg","65acd3dc07b0f79fb8f145afff7278a3"],["/blog/medias/featureimages/44.jpg","442fc8bbafa23ae28f4ca9507a04dcde"],["/blog/medias/featureimages/45.jpg","f9e38810a14afae00c1ae463caf38066"],["/blog/medias/featureimages/46.jpg","b5a0aa594a0618cfd6ab734ccbc65d12"],["/blog/medias/featureimages/47.jpg","9c2ae5a83d579f919971bd258d1ff46c"],["/blog/medias/featureimages/48.jpg","8aac59005423b76214e25ed1dcefa527"],["/blog/medias/featureimages/5.jpg","eeb46fbd8f9c6999a2f3fbdcf34e8b3e"],["/blog/medias/featureimages/6.jpg","ae4562052cf07bc1912d5fd90e00b2ce"],["/blog/medias/featureimages/7.jpg","af5b8a1b0fbab59e68a69005b2a0eeb7"],["/blog/medias/featureimages/8.jpg","6d9136c0bf542e136dd70a6a7c97521b"],["/blog/medias/featureimages/9.jpg","52e8f9aca543d2d4838c14bce33ecee1"],["/blog/medias/icp.png","60aa047315ba11596d9f954900c86fdb"],["/blog/medias/images/01.jpg","df3a6be5078170d97b0fa7af440c00d5"],["/blog/medias/images/02.jpg","e48d5fab83ae2f90e2e6f0eef22ec85c"],["/blog/medias/images/03.jpg","01d3b8abfc97d822ef159033b3cec89f"],["/blog/medias/logo.png","6fd306e0fb239e42ec8f82793e6ae6ee"],["/blog/medias/reward/alipay.jpg","d701aed14a721d518b2e6c0161ae75e4"],["/blog/medias/reward/wechat.png","1a43b0ff83befd980b81e4a778797ae4"],["/blog/message/index.html","efadc4b86bcd69a90a080ac14180365e"],["/blog/page/2/index.html","1f080b923c5f47361d2c73ee9fb70b71"],["/blog/page/3/index.html","9d8bc741cf518a6dda7638dc7e746e86"],["/blog/sw-register.js","00daf59b33cc75bdde074f7e3ee15365"],["/blog/tags/Linux/index.html","952af06aa06ec6d96dfb3fba73eb7626"],["/blog/tags/Markdown/index.html","0d74b5e98eb27f0fff552a8d5d2ea5e9"],["/blog/tags/Markdown/page/2/index.html","044579c997d9146bbf7cbb8024abb79e"],["/blog/tags/Typora/index.html","ca2989872e63b9360563b5cdbcf46e4e"],["/blog/tags/Typora/page/2/index.html","859569208b8103f98b9123c4bd0e8586"],["/blog/tags/index.html","8df27f1496a0ca1da22f57f20f03f2b0"],["/blog/tags/jQuery/index.html","1219918489b6d00e1c225e9552acf0d8"],["/blog/tags/python/index.html","12984d59d829c2341dd5426befe8f663"],["/blog/tags/电脑维修/index.html","d47bfaad112cbc2efbb490181882390b"],["/blog/tags/表单验证/index.html","1b9b842d092c0a04fd84b344e5902f14"],["/blog/tags/表格/index.html","382006c83c0427c7c69bbc2f905821f9"],["/blog/tags/诗词/index.html","a309965ec5440c789ec21b895656b44b"],["/blog/video/index.html","319b4f517a3643a505770e31915a3c35"]];
var cacheName = 'sw-precache-v3--' + (self.registration ? self.registration.scope : '');
var firstRegister = 1; // 默认1是首次安装SW， 0是SW更新


var ignoreUrlParametersMatching = [/^utm_/];


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var cleanResponse = function (originalResponse) {
    // 如果没有重定向响应，不需干啥
    if (!originalResponse.redirected) {
        return Promise.resolve(originalResponse);
    }

    // Firefox 50 及以下不知处 Response.body 流, 所以我们需要读取整个body以blob形式返回。
    var bodyPromise = 'body' in originalResponse ?
        Promise.resolve(originalResponse.body) :
        originalResponse.blob();

    return bodyPromise.then(function (body) {
        // new Response() 可同时支持 stream or Blob.
        return new Response(body, {
            headers: originalResponse.headers,
            status: originalResponse.status,
            statusText: originalResponse.statusText
        });
    });
};

var createCacheKey = function (originalUrl, paramName, paramValue,
    dontCacheBustUrlsMatching) {

    // 创建一个新的URL对象，避免影响原始URL
    var url = new URL(originalUrl);

    // 如果 dontCacheBustUrlsMatching 值没有设置，或是没有匹配到，将值拼接到url.serach后
    if (!dontCacheBustUrlsMatching ||
        !(url.pathname.match(dontCacheBustUrlsMatching))) {
        url.search += (url.search ? '&' : '') +
            encodeURIComponent(paramName) + '=' + encodeURIComponent(paramValue);
    }

    return url.toString();
};

var isPathWhitelisted = function (whitelist, absoluteUrlString) {
    // 如果 whitelist 是空数组，则认为全部都在白名单内
    if (whitelist.length === 0) {
        return true;
    }

    // 否则逐个匹配正则匹配并返回
    var path = (new URL(absoluteUrlString)).pathname;
    return whitelist.some(function (whitelistedPathRegex) {
        return path.match(whitelistedPathRegex);
    });
};

var stripIgnoredUrlParameters = function (originalUrl,
    ignoreUrlParametersMatching) {
    var url = new URL(originalUrl);
    // 移除 hash; 查看 https://github.com/GoogleChrome/sw-precache/issues/290
    url.hash = '';

    url.search = url.search.slice(1) // 是否包含 '?'
        .split('&') // 分割成数组 'key=value' 的形式
        .map(function (kv) {
            return kv.split('='); // 分割每个 'key=value' 字符串成 [key, value] 形式
        })
        .filter(function (kv) {
            return ignoreUrlParametersMatching.every(function (ignoredRegex) {
                return !ignoredRegex.test(kv[0]); // 如果 key 没有匹配到任何忽略参数正则，就 Return true
            });
        })
        .map(function (kv) {
            return kv.join('='); // 重新把 [key, value] 格式转换为 'key=value' 字符串
        })
        .join('&'); // 将所有参数 'key=value' 以 '&' 拼接

    return url.toString();
};


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var hashParamName = '_sw-precache';
var urlsToCacheKeys = new Map(
    precacheConfig.map(function (item) {
        var relativeUrl = item[0];
        var hash = item[1];
        var absoluteUrl = new URL(relativeUrl, self.location);
        var cacheKey = createCacheKey(absoluteUrl, hashParamName, hash, false);
        return [absoluteUrl.toString(), cacheKey];
    })
);

function setOfCachedUrls(cache) {
    return cache.keys().then(function (requests) {
        // 如果原cacheName中没有缓存任何收，就默认是首次安装，否则认为是SW更新
        if (requests && requests.length > 0) {
            firstRegister = 0; // SW更新
        }
        return requests.map(function (request) {
            return request.url;
        });
    }).then(function (urls) {
        return new Set(urls);
    });
}

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return setOfCachedUrls(cache).then(function (cachedUrls) {
                return Promise.all(
                    Array.from(urlsToCacheKeys.values()).map(function (cacheKey) {
                        // 如果缓存中没有匹配到cacheKey，添加进去
                        if (!cachedUrls.has(cacheKey)) {
                            var request = new Request(cacheKey, { credentials: 'same-origin' });
                            return fetch(request).then(function (response) {
                                // 只要返回200才能继续，否则直接抛错
                                if (!response.ok) {
                                    throw new Error('Request for ' + cacheKey + ' returned a ' +
                                        'response with status ' + response.status);
                                }

                                return cleanResponse(response).then(function (responseToCache) {
                                    return cache.put(cacheKey, responseToCache);
                                });
                            });
                        }
                    })
                );
            });
        })
            .then(function () {
            
            // 强制 SW 状态 installing -> activate
            return self.skipWaiting();
            
        })
    );
});

self.addEventListener('activate', function (event) {
    var setOfExpectedUrls = new Set(urlsToCacheKeys.values());

    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return cache.keys().then(function (existingRequests) {
                return Promise.all(
                    existingRequests.map(function (existingRequest) {
                        // 删除原缓存中相同键值内容
                        if (!setOfExpectedUrls.has(existingRequest.url)) {
                            return cache.delete(existingRequest);
                        }
                    })
                );
            });
        }).then(function () {
            
            return self.clients.claim();
            
        }).then(function () {
                // 如果是首次安装 SW 时, 不发送更新消息（是否是首次安装，通过指定cacheName 中是否有缓存信息判断）
                // 如果不是首次安装，则是内容有更新，需要通知页面重载更新
                if (!firstRegister) {
                    return self.clients.matchAll()
                        .then(function (clients) {
                            if (clients && clients.length) {
                                clients.forEach(function (client) {
                                    client.postMessage('sw.update');
                                })
                            }
                        })
                }
            })
    );
});



    self.addEventListener('fetch', function (event) {
        if (event.request.method === 'GET') {

            // 是否应该 event.respondWith()，需要我们逐步的判断
            // 而且也方便了后期做特殊的特殊
            var shouldRespond;


            // 首先去除已配置的忽略参数及hash
            // 查看缓存简直中是否包含该请求，包含就将shouldRespond 设为true
            var url = stripIgnoredUrlParameters(event.request.url, ignoreUrlParametersMatching);
            shouldRespond = urlsToCacheKeys.has(url);

            // 如果 shouldRespond 是 false, 我们在url后默认增加 'index.html'
            // (或者是你在配置文件中自行配置的 directoryIndex 参数值)，继续查找缓存列表
            var directoryIndex = 'index.html';
            if (!shouldRespond && directoryIndex) {
                url = addDirectoryIndex(url, directoryIndex);
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 仍是 false，检查是否是navigation
            // request， 如果是的话，判断是否能与 navigateFallbackWhitelist 正则列表匹配
            var navigateFallback = '';
            if (!shouldRespond &&
                navigateFallback &&
                (event.request.mode === 'navigate') &&
                isPathWhitelisted([], event.request.url)
            ) {
                url = new URL(navigateFallback, self.location).toString();
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 被置为 true
            // 则 event.respondWith()匹配缓存返回结果，匹配不成就直接请求.
            if (shouldRespond) {
                event.respondWith(
                    caches.open(cacheName).then(function (cache) {
                        return cache.match(urlsToCacheKeys.get(url)).then(function (response) {
                            if (response) {
                                return response;
                            }
                            throw Error('The cached response that was expected is missing.');
                        });
                    }).catch(function (e) {
                        // 如果捕获到异常错误，直接返回 fetch() 请求资源
                        console.warn('Couldn\'t serve response for "%s" from cache: %O', event.request.url, e);
                        return fetch(event.request);
                    })
                );
            }
        }
    });









/* eslint-enable */
