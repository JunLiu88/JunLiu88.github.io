/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/liujunblog/2018/09/07/typora-vue-theme-zhu-ti-jie-shao/index.html","6763dcaf61208ccc59b671b30d6e8dc9"],["/liujunblog/2022/03/11/zhuang-shi-qi-1/index.html","22e5d7fafaebc5071e8838e4a48020da"],["/liujunblog/2022/03/11/zhuang-shi-qi-2/index.html","b0d1dd69727f291e83416d417e50ac62"],["/liujunblog/2022/06/26/book/index.html","079bd749d3f3b6784bc485bb6b185649"],["/liujunblog/2022/06/26/paper/index.html","02f0ae5dd3f01baa2462544853b998df"],["/liujunblog/2022/06/26/postname/index.html","bb7ddbe61dff6304e410b2b00d38df81"],["/liujunblog/2022/06/26/test/1656170529448.png","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/2022/06/26/test/1656170968719.png","891ea5f9186f889adef7b215d9be9948"],["/liujunblog/2022/06/26/test/1656170975609.png","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/2022/06/26/test/1656171152326.png","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/2022/06/26/test/index.html","843654aa830e59fe6d3619793f0a8cbc"],["/liujunblog/2022/06/27/markdown-establish-table/index.html","ba87feb2b7048b9a4ea14a7a93282167"],["/liujunblog/2022/06/27/python-multithreading/index.html","7f484e9f127e5d40dd046e7796f6080f"],["/liujunblog/2022/06/27/shi-ci-chuang-zuo/index.html","4a33f9ecf1dec7a9b881a5ab9e4cb8fc"],["/liujunblog/2022/06/27/xing-qu-yu-ji-neng-fu-ben/index.html","18ceb5fcb185bbbadcc1ceb7e320094a"],["/liujunblog/2022/06/27/xing-qu-yu-ji-neng/index.html","88c5142ddfc37d5097f3036fa6a79dd3"],["/liujunblog/2022/06/29/helloqin/index.html","48aeaaf9cb8b3b73e29ee6701ca553b4"],["/liujunblog/2022/07/12/di-01-zhang-zhun-bei-gong-zuo/index.html","566f86079319c130560b9ecf8033c57a"],["/liujunblog/2022/07/12/di-02-zhang-python-yu-fa-ji-chu-ipython-he-jupyter-notebooks/index.html","cbc9d6a7061ededd6bf9a165d5bf00be"],["/liujunblog/2022/07/12/di-03-zhang-python-de-shu-ju-jie-gou-han-shu-he-wen-jian/index.html","8fd0df64b82da89baa5b41a17beaba27"],["/liujunblog/2022/07/12/di-04-zhang-numpy-ji-chu-shu-zu-he-shi-liang-ji-suan/index.html","44894931bee94bda4564105199f8004b"],["/liujunblog/2022/07/12/di-05-zhang-pandas-ru-men/index.html","1bccb2501fd396852b2cb14ddf80870a"],["/liujunblog/2022/07/12/di-06-zhang-shu-ju-jia-zai-cun-chu-yu-wen-jian-ge-shi/index.html","71dabb8ee46bb0d2e49f847d7ba59697"],["/liujunblog/2022/07/12/di-07-zhang-shu-ju-qing-xi-he-zhun-bei/index.html","2c845bf9a6070a4b0d10be88ed98c327"],["/liujunblog/2022/07/12/di-08-zhang-shu-ju-gui-zheng-ju-he-he-bing-he-chong-su/index.html","f8abf2a14aa9907b1d8fb5116bff2821"],["/liujunblog/2022/07/12/di-09-zhang-hui-tu-he-ke-shi-hua/index.html","d881c4d649016394fcc2c7308ca6a0da"],["/liujunblog/2022/07/12/di-10-zhang-shu-ju-ju-he-yu-fen-zu-yun-suan/index.html","0c9bf530b310f010fbf6064db23b88ab"],["/liujunblog/2022/07/12/di-11-zhang-shi-jian-xu-lie/index.html","208b521a16f927528f375e86c6417506"],["/liujunblog/2022/07/12/di-12-zhang-pandas-gao-ji-ying-yong/index.html","d456a2b2446c691ce1517ba6e011aab8"],["/liujunblog/2022/07/12/di-13-zhang-python-jian-mo-ku-jie-shao/index.html","14c7f58a1ddd25c2e7fb46b7658af37f"],["/liujunblog/2022/07/12/di-14-zhang-shu-ju-fen-xi-an-li/index.html","1b04a2846d07dcc13342971cbd93f05a"],["/liujunblog/2022/07/12/fu-lu-a-numpy-gao-ji-ying-yong/index.html","b39166cef03fc8794497f4f0f277d895"],["/liujunblog/2022/07/12/fu-lu-b-geng-duo-guan-yu-ipython-de-nei-rong-wan/index.html","b07f683089c89c15e740505950d3ab45"],["/liujunblog/2022/07/12/python3/index.html","7bece5b1de49e2221d0144ad0170f70f"],["/liujunblog/2022/07/12/python4/index.html","3ae569f29647d1320ed6897e5e661fed"],["/liujunblog/2022/07/12/shell-bian-liang/index.html","6e01d00852b77f8fd26979e0a0fa619e"],["/liujunblog/2023/08/20/hello-world-fu-ben/index.html","e6c561a2c0d8d9653c8a5a3bd7969e7d"],["/liujunblog/2023/08/20/hello-world/index.html","3fdfd3282ac0af9a658dddb6cc7e3954"],["/liujunblog/2023/08/20/lizi2-2/index.html","d72ed4e5a18fbeda0f0fd13508ff78c8"],["/liujunblog/2023/08/20/test-figure/index.html","dab2fa9bdc21b5e2661cf83e944d4c69"],["/liujunblog/404/index.html","9fdb098d1ab517e7fc72fa4f1421e169"],["/liujunblog/Research/index.html","4787b5c7feddad44d90f3344affd787b"],["/liujunblog/Resume/Python-Multithreading.html","c25be402ad2deb49cf193714892f1703"],["/liujunblog/Resume/index.html","ec967e319732892caf6752b9c980f3c5"],["/liujunblog/about/index.html","59f206e62fc2a44cdbe32f20459e0b77"],["/liujunblog/archives/2018/09/index.html","58331cbc8e645161a1b29a082382e167"],["/liujunblog/archives/2018/index.html","4f6080f9462acd5fc3449e6e19b8ed14"],["/liujunblog/archives/2022/03/index.html","496bf761496f1ae772f3ea82384dc1f2"],["/liujunblog/archives/2022/06/index.html","2f8b9c2f0c39a5a3e5323b15a85be5d6"],["/liujunblog/archives/2022/07/index.html","3e5069f6646838338ee60057804a2520"],["/liujunblog/archives/2022/07/page/2/index.html","0028bdeadbb0408be0199daa57da681c"],["/liujunblog/archives/2022/index.html","0cd1b1644df1ee8175678ec790cd69cb"],["/liujunblog/archives/2022/page/2/index.html","82709fab6cda06d30c8549909e0ee762"],["/liujunblog/archives/2022/page/3/index.html","0cde3ee8829e31d60cb566f17dde6889"],["/liujunblog/archives/2023/08/index.html","a137042b2b512a3b6442ad8cce0ad878"],["/liujunblog/archives/2023/index.html","67588f8420cb55e668397ee7f47901b7"],["/liujunblog/archives/index.html","a9c8e39efe6e751de05651eb8a6a4755"],["/liujunblog/archives/page/2/index.html","48ea4c20ad1cb0b9d54badd2366c38eb"],["/liujunblog/archives/page/3/index.html","6db386580de2e6a2b6005c17843a9d8a"],["/liujunblog/asset/eb000246c28bd59257e86db29bed6ea.jpg","16315f6dad3ab2ef0f442599be8734f8"],["/liujunblog/asset/galleries/index.html","59e1ed7191fa06ba8a965bf71a33c7c8"],["/liujunblog/asset/motto.jpg","6513fad0eb8349853ca07ca2b45fca8b"],["/liujunblog/asset/电脑1.jpg","1cb380560575e7e4a77fc6746206beee"],["/liujunblog/asset/电脑2.jpg","9a8e6960b54a0ad2ba355706ff2224ad"],["/liujunblog/asset/简历/888_页面_1.jpg","8f3c9f6a5411e4caa377250cbab866c3"],["/liujunblog/asset/简历/888_页面_1.png","6b2fa9e21056f8ff96a51bb08770e84d"],["/liujunblog/asset/简历/888_页面_3.jpg","903a933ade65050b4ff50261f7d93c78"],["/liujunblog/asset/简历/888_页面_3.png","ee42524a0d5d5f02ec29691d75f6abb1"],["/liujunblog/asset/简历/888_页面_4.jpg","292477159c6711f12816e4b99cc6002a"],["/liujunblog/asset/简历/888_页面_4.png","01011ccd7d8825bc94890ffbb297862a"],["/liujunblog/asset/简历/刘俊个人简历_page-0001.jpg","26aa9e91ca9c2fddb888f8d8400389b4"],["/liujunblog/asset/简历/刘俊个人简历_page-0002.jpg","3c3a1a537a1bac4ba397cf164ef9c120"],["/liujunblog/asset/简历/刘俊个人简历_page-0003.jpg","bcf296e566047fa0c00a9c4716dc23d9"],["/liujunblog/asset/简历/刘俊个人简历_page-0004.jpg","70b5f94598821141497e75e17075135e"],["/liujunblog/asset/简历/刘俊个人简历_page-0005.jpg","d63cd9863f6bad7e5abd11a17db40d77"],["/liujunblog/asset/简历/刘俊个人简历_page-0006.jpg","f528a6a1423145905583ba4616a4727e"],["/liujunblog/asset/简历/刘俊个人简历_page-0007.jpg","c9696751a08a4dafdcfa1173b1a807b0"],["/liujunblog/asset/简历/刘俊个人简历_page-0008.jpg","3b908af1c123e80be91e14238f1606bf"],["/liujunblog/asset/简历/刘俊个人简历_page-0009.jpg","7d153e300a4b9a3d3a747fe0634437f3"],["/liujunblog/asset/简历/刘俊个人简历_page-0010.jpg","27462b1b653580b6d71d1244687e5e9b"],["/liujunblog/asset/简历/刘俊个人简历_page-0011.jpg","abe025dc32fd101f6f954973921b012b"],["/liujunblog/asset/简历/刘俊个人简历_page-0012.jpg","50f26e43c842ade85dca4b8cd8474d2c"],["/liujunblog/asset/简历/刘俊个人简历_page-0013.jpg","1eb050c47055fa7be91692831b125c91"],["/liujunblog/asset/诗词1.jpg","1dfac750f127eb506ad5c8f9e5e80a0d"],["/liujunblog/asset/诗词2.jpg","7f334e20931ebe5ce891355fd94094ba"],["/liujunblog/categories/Diary/Games/index.html","39b544a1e0e5e823eeeadd395164d7a3"],["/liujunblog/categories/Diary/PlayStation/index.html","68eb648d1fb0d212a1c57ad531d41cd5"],["/liujunblog/categories/Diary/index.html","fecde04d77b5295f963f5fcabe2217d6"],["/liujunblog/categories/Life/index.html","4a7f5b2e679ba1c10ae466f729fa5349"],["/liujunblog/categories/Linux/index.html","b5829eaf77933ca9f54c422d9e78c15c"],["/liujunblog/categories/index.html","8711da4bd8fe2cb80f7642618bce89c7"],["/liujunblog/categories/python/index.html","4663a4ed3b5a98c6491f2e9621f8fcbe"],["/liujunblog/categories/python/page/2/index.html","61cf5ff3c6bda56512253382aeb2cc09"],["/liujunblog/categories/python/学习/index.html","4e69adf02f45cbc2fd978ce17c387843"],["/liujunblog/categories/兴趣与技能/index.html","a3ed6c879a639e14c989fea8ffbd127d"],["/liujunblog/categories/学习/index.html","5085837cf97e86b2834320d16f70df4f"],["/liujunblog/categories/科研/index.html","04c9a4627eba31ac961f7fff60f7d91b"],["/liujunblog/categories/诗词创作/index.html","03bc7c2fc0f284695bb5de9096b558cc"],["/liujunblog/contact/index.html","62a0b0809d376082e5a90e50728cfb63"],["/liujunblog/css/barrager.css","c3faa9826b45bdd738e401f0a9c4192f"],["/liujunblog/css/bb.css","a13497fcf67377687248cad43633417c"],["/liujunblog/css/gallery.css","995e260b3cd2e85de9f9892b11239361"],["/liujunblog/css/gitment.css","dcd15488193705c273213e72e5ebb7ce"],["/liujunblog/css/matery.css","ef7944e8f33588d03638e3ca690ef6f5"],["/liujunblog/css/my-gitalk.css","3de42b649a2216cc9bbee350cde6a7e0"],["/liujunblog/css/my.css","c4ad2103f0a537e360bd16650e547b22"],["/liujunblog/favicon.png","bb44feefd80d6541316f0a21cb5cb824"],["/liujunblog/friends/index.html","7c82eb264728ebc60d472b54475c73ed"],["/liujunblog/galleries/index.html","17cc2f940ac4b5d0ba847f5910701370"],["/liujunblog/images/0.jpg","f751cba3a4cd6381611bb4ec97d35e77"],["/liujunblog/images/1.jpg","d440f1a8faa3af050511b79ae30a10b0"],["/liujunblog/images/10.jpg","daaa0bfde5bade9fd47a9828a89c1044"],["/liujunblog/images/11.jpg","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/images/12.jpg","df9abf1fa933cee751d211828c35e4f5"],["/liujunblog/images/13.jpg","677c90f32232dd162b9c504ff176b100"],["/liujunblog/images/14.jpg","891ea5f9186f889adef7b215d9be9948"],["/liujunblog/images/15.jpg","3cf1acc3d317690beae0520a1e606b30"],["/liujunblog/images/16.jpg","403a5973092edf7b1fc9cfb809ed4b05"],["/liujunblog/images/17.jpg","a88c2a1cc175f75b8b60f3224026b4de"],["/liujunblog/images/18.jpg","d8104647c594f21438cbc17331c57025"],["/liujunblog/images/19.jpg","86258814e4374b85adac9bd8235ad110"],["/liujunblog/images/2.jpg","d2f7104d393ee322de0cba7313eddf74"],["/liujunblog/images/20.jpg","0ec7a7cc344f3d47dbc556ea312a365f"],["/liujunblog/images/21.jpg","7202402f259237ea1f3f6bb82d208888"],["/liujunblog/images/22.jpg","6b1b1da789eecd376a5e6843314f26ad"],["/liujunblog/images/23.jpg","95ea042be75c28794ddca649388ad3c7"],["/liujunblog/images/24.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/liujunblog/images/25.jpg","306003d8042084347393c395cf75c56d"],["/liujunblog/images/26.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/liujunblog/images/27.jpg","4cce4149d398bae2604996c73b6ca8cf"],["/liujunblog/images/28.jpg","268d17eb58cd014f6763a21bf0dd95cd"],["/liujunblog/images/29.jpg","5cafd4bf02f4f755df8a890a411cdcb3"],["/liujunblog/images/3.jpg","afcee76cc47ff729c484202e201cafd4"],["/liujunblog/images/30.jpg","8f21741323b67ca21fcbd740ad921898"],["/liujunblog/images/31.jpg","7eb8adb53ad6f13ab75856fd33d046ea"],["/liujunblog/images/32.jpg","e7699760a5c8f2213077ced4526e9734"],["/liujunblog/images/33.jpg","08d1f3ca19ce285bb3ea6fde68e50bef"],["/liujunblog/images/34.jpg","a7e59e3f9f8416613b720d64812c3797"],["/liujunblog/images/35.jpg","8abfe5f50f26b9e1454f566f70048b8b"],["/liujunblog/images/36.jpg","d4702786d6babe71f73f40d23443744b"],["/liujunblog/images/37.jpg","ee60d58f83933dfc1ac8e756bb009239"],["/liujunblog/images/38.jpg","0eaa28b155e5cb36465c8956e484ea1d"],["/liujunblog/images/39.jpg","f187773712edf0b8d08a5c503a5c4511"],["/liujunblog/images/4.jpg","ddd80ccca8d84079255bbfbf4244debd"],["/liujunblog/images/40.jpg","1861c741ca70b5dd915d0ab77f1f1060"],["/liujunblog/images/41.jpg","210e101723fb4d3d2b265401c399b5f8"],["/liujunblog/images/42.jpg","341701e964c33cea308cfc020daa8e28"],["/liujunblog/images/43.jpg","65acd3dc07b0f79fb8f145afff7278a3"],["/liujunblog/images/44.jpg","442fc8bbafa23ae28f4ca9507a04dcde"],["/liujunblog/images/45.jpg","f9e38810a14afae00c1ae463caf38066"],["/liujunblog/images/46.jpg","b5a0aa594a0618cfd6ab734ccbc65d12"],["/liujunblog/images/47.jpg","9c2ae5a83d579f919971bd258d1ff46c"],["/liujunblog/images/48.jpg","8aac59005423b76214e25ed1dcefa527"],["/liujunblog/images/5.jpg","eeb46fbd8f9c6999a2f3fbdcf34e8b3e"],["/liujunblog/images/6.jpg","ae4562052cf07bc1912d5fd90e00b2ce"],["/liujunblog/images/7.jpg","af5b8a1b0fbab59e68a69005b2a0eeb7"],["/liujunblog/images/8.jpg","6d9136c0bf542e136dd70a6a7c97521b"],["/liujunblog/images/9.jpg","52e8f9aca543d2d4838c14bce33ecee1"],["/liujunblog/index.html","de9987e51596e20308225532b025611d"],["/liujunblog/interests_and_skills/index.html","4fb68d2434ba771b204c0e86b2afcbaa"],["/liujunblog/js/crypto-js.js","60ab5dbd46dfa34dfef3c1548a22a978"],["/liujunblog/js/gallery-encrypt.js","84a2c90b15a9313ca9a29ef49e70ba3d"],["/liujunblog/js/jquery.barrager.js","1c84c8e84cd2f94bdb222c75f0638bb6"],["/liujunblog/js/matery.js","c2d4306a24948ffd6f7f853449c2e44b"],["/liujunblog/js/search.js","7eca48f0950d5e0a2e04b65964c34d2f"],["/liujunblog/libs/animate/animate.min.css","178b651958ceff556cbc5f355e08bbf1"],["/liujunblog/libs/aos/aos.css","04140612fb8b418cda27dee6ecf61042"],["/liujunblog/libs/aos/aos.js","9cc58a148779953a5ebe9360d6cf978c"],["/liujunblog/libs/aplayer/APlayer.min.css","fbe994054426fadb2dff69d824c5c67a"],["/liujunblog/libs/aplayer/APlayer.min.js","8f1017e7a73737e631ff95fa51e4e7d7"],["/liujunblog/libs/aplayer/Meting.min.js","c0e989e618a2c6f90f59fa1822941d75"],["/liujunblog/libs/awesome/css/all.css","fe11a3a32db7284d920063f21e7d3777"],["/liujunblog/libs/awesome/css/all.min.css","dfb8fc36e102730fddf78b5494eb0035"],["/liujunblog/libs/awesome/webfonts/fa-brands-400.ttf","0fbfc862056bad982c93ba51460e31d9"],["/liujunblog/libs/awesome/webfonts/fa-regular-400.ttf","35307505c129ab1f9173f7917b50756f"],["/liujunblog/libs/awesome/webfonts/fa-solid-900.ttf","ffc89d3ea2e2c3ba295689305f91ca78"],["/liujunblog/libs/awesome/webfonts/fa-v4compatibility.ttf","4bde6a62454b669bb0ce0448491a71d7"],["/liujunblog/libs/background/canvas-nest.js","a62fd97db8d4bce3a5e30406831e398d"],["/liujunblog/libs/background/ribbon-dynamic.js","eb6e9d5f62d717fa62445227883dc7b7"],["/liujunblog/libs/background/ribbon-refresh.min.js","6692e63df52b5230e673fc0a3aea5534"],["/liujunblog/libs/background/ribbon.min.js","52d83827dd2784a3d41b65694a6534e5"],["/liujunblog/libs/codeBlock/codeBlockFuction.js","1f379c32001349805cb987371cfccd1a"],["/liujunblog/libs/codeBlock/codeCopy.js","efa20c294ac279ca9c5a55e4299b80be"],["/liujunblog/libs/codeBlock/codeLang.js","dc4533be151964237f2a0006db27e5fa"],["/liujunblog/libs/codeBlock/codeShrink.js","ae277c5d8f8336fce64f89203b926d19"],["/liujunblog/libs/cryptojs/crypto-js.min.js","a39fc84fa7659e1d898bbcddf20aa989"],["/liujunblog/libs/dplayer/DPlayer.min.css","31ac9b1a5a7f018dcc9a0e0f66261c08"],["/liujunblog/libs/dplayer/DPlayer.min.js","472552604f19815d0a634bd3d953171e"],["/liujunblog/libs/echarts/echarts.min.js","b4af19a834bf7cd6435dd8e1ad24cc90"],["/liujunblog/libs/fancybox/fancybox.js","49a6b4d019a934bcf83f0c397eba82d8"],["/liujunblog/libs/fancybox/jquery.fancybox.css","a2d42584292f64c5827e8b67b1b38726"],["/liujunblog/libs/gitalk/gitalk.css","8476031a633732dff9875feae0890070"],["/liujunblog/libs/gitalk/gitalk.min.js","7152eaccbb4bfa6333e19971960018e9"],["/liujunblog/libs/gitment/gitment-default.css","46f304e637384c546f25b5ad90f0fe5a"],["/liujunblog/libs/gitment/gitment.js","2d64177544df22f08ccc1c86fc181e0e"],["/liujunblog/libs/instantpage/instantpage.js","47fcedd7bba8eb1ad3b035c8727f06b5"],["/liujunblog/libs/jqcloud/jqcloud-1.0.4.min.js","b5b4d1002ff256e9bed2b339f572dedc"],["/liujunblog/libs/jqcloud/jqcloud.css","978ed746c5673321fba8401ed6a536ac"],["/liujunblog/libs/jquery/jquery-3.6.0.min.js","8fb8fee4fcc3cc86ff6c724154c49c42"],["/liujunblog/libs/justifiedGallery/justifiedGallery.min.css","0eb3894f1fb48fbc54fbd2072b4372f8"],["/liujunblog/libs/justifiedGallery/justifiedGallery.min.js","f12e15ba020d049ba166af44960051c9"],["/liujunblog/libs/lightGallery/css/lightgallery.min.css","0ecaf59cd1b7e19f2a7b34683d32068c"],["/liujunblog/libs/lightGallery/fonts/lg.svg","2ec2cb2199d4d881e6a6ad86690f6add"],["/liujunblog/libs/lightGallery/fonts/lg.ttf","f4292655f93dd12d9b8e4fc067ef2489"],["/liujunblog/libs/lightGallery/fonts/lg.woff","1fbfd4bcffccb94e8e8a5ea70616b296"],["/liujunblog/libs/lightGallery/img/loading.gif","bbdac9cda255c54bfd809110aff87898"],["/liujunblog/libs/lightGallery/img/video-play.png","d672259b56b5dd1abdff3a98d87864e8"],["/liujunblog/libs/lightGallery/img/vimeo-play.png","a951123e4f7cb5d037a6a872f001a8af"],["/liujunblog/libs/lightGallery/img/youtube-play.png","6267452d4f9c32c7550cec6587f985d3"],["/liujunblog/libs/lightGallery/js/lightgallery-all.min.js","b4705ab663a9555d29fa69a3cf6bec0b"],["/liujunblog/libs/masonry/masonry.pkgd.min.js","520e46df77727aaf3d5e799ef241be02"],["/liujunblog/libs/materialize/materialize.min.css","3a5681d6939e48ba5038fbf8f9f244a2"],["/liujunblog/libs/materialize/materialize.min.js","87d84bf8b4cc051c16092d27b1a7d9b3"],["/liujunblog/libs/mermaid/mermaid.min.css","5e9cbdf9d18097fc1d4649670a5be633"],["/liujunblog/libs/mermaid/mermaid.min.js","ded87f243544923cd210927ca94ab13c"],["/liujunblog/libs/minivaline/MiniValine.js","bb0f8ed46503472ce77575f9db9dda93"],["/liujunblog/libs/others/TencentCaptcha.js","628af9af35fd7579c1b5f481f7a77aa0"],["/liujunblog/libs/others/busuanzi.pure.mini.js","4c9a89414b97bb2053ccc7cb83c83b6e"],["/liujunblog/libs/others/clicklove.js","6a3861c11c04010dd4de27c162cb8a83"],["/liujunblog/libs/others/sakura-half.js","d1cccaec887352d5fff341f873ee0210"],["/liujunblog/libs/others/sakura-reduce.js","c86b1fe1a4f144ec4784b13b17821869"],["/liujunblog/libs/others/sakura-small.js","d9a110e05f736ef48c93f05b45edd397"],["/liujunblog/libs/others/sakura.js","cb6251075cc14487276119b508cd68bf"],["/liujunblog/libs/others/snow.js","f320c79941e71f888b78084d8041e8d9"],["/liujunblog/libs/others/star.js","27343eec730d8dc904e90c898ee84824"],["/liujunblog/libs/prism/prism.min.css","4b60600e667d6e9c12c09847efad9212"],["/liujunblog/libs/prism/prism.min.js","c5836472f4637c9b4ab02b6f4eaf0bae"],["/liujunblog/libs/scrollprogress/scrollProgress.min.js","63212ebfb10736224d44bcda8a155278"],["/liujunblog/libs/share/css/share.min.css","a5d28161d70468ec2378da676284a34f"],["/liujunblog/libs/share/fonts/iconfont.eot","e83ffaa95463f987abe5db5bbbe303cc"],["/liujunblog/libs/share/fonts/iconfont.svg","6b3cbfae255ab1f2c1e8e8bfc80754d4"],["/liujunblog/libs/share/fonts/iconfont.ttf","9ac2cc5ae8616eb50c033525dc14a5eb"],["/liujunblog/libs/share/fonts/iconfont.woff","bf0fc2ec6e2a614635e0ab6e81d059ef"],["/liujunblog/libs/share/js/jquery.share.min.js","044c903516dd20036471d65d5269821c"],["/liujunblog/libs/share/js/social-share.min.js","7d8197222dcdbe0e7e645a605bf76851"],["/liujunblog/libs/tocbot/tocbot.css","e8f0173e7c5216e5359587a88a570b77"],["/liujunblog/libs/tocbot/tocbot.min.js","4d7b1dfb31f74b6d0701cf3120933597"],["/liujunblog/libs/twikoo/twikoo.all.min.js","feefb4c63d8eea58211ef6113d5ef163"],["/liujunblog/libs/typed/typed.js","477fdd6405150093080290d2e8153eac"],["/liujunblog/libs/valine/Valine.min.js","331401bbfbdcceabffa29e3507e00be4"],["/liujunblog/libs/valine/av-min.js","b3a0738d1144660f94741da963c1d268"],["/liujunblog/libs/waline/Waline.min.js","ed6cbbe9d1e40233030635398ed386aa"],["/liujunblog/masterpiece/index.html","f5ad11bd43e9de11e1c773b9270af6d6"],["/liujunblog/medias/avatar.jpg","415de4d5d462d6bd318c09824113e54e"],["/liujunblog/medias/banner/0.jpg","306003d8042084347393c395cf75c56d"],["/liujunblog/medias/banner/1.jpg","9269002d0873d0e0fe9c9384507a0f81"],["/liujunblog/medias/banner/2.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/liujunblog/medias/banner/3.jpg","8c7505b632239a7c4e39f1667c3928b0"],["/liujunblog/medias/banner/4.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/liujunblog/medias/banner/5.jpg","ac669fc927093822996b6bfbafc9c3a0"],["/liujunblog/medias/banner/6.jpg","a939c8c257fad2cf32ff4db949f6d578"],["/liujunblog/medias/barrager/0.png","f5d8318197ffd7ce9aacf308bf186c5e"],["/liujunblog/medias/barrager/1.png","ea244312d1bf53680470f3da4d308bb4"],["/liujunblog/medias/barrager/2.png","50e265a8acfea4b3bafd407dff4ceaba"],["/liujunblog/medias/barrager/close.png","ab45ca050318e57b6559bb3503bc19a1"],["/liujunblog/medias/comment_bg.png","04208f25e34b8f29f072efbb2e212c86"],["/liujunblog/medias/cover.jpg","1253d8cf7abf8e92af47bda2bf61bd84"],["/liujunblog/medias/featureimages/0.jpg","f751cba3a4cd6381611bb4ec97d35e77"],["/liujunblog/medias/featureimages/1.jpg","d440f1a8faa3af050511b79ae30a10b0"],["/liujunblog/medias/featureimages/10.jpg","daaa0bfde5bade9fd47a9828a89c1044"],["/liujunblog/medias/featureimages/11.jpg","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/medias/featureimages/12.jpg","df9abf1fa933cee751d211828c35e4f5"],["/liujunblog/medias/featureimages/13.jpg","677c90f32232dd162b9c504ff176b100"],["/liujunblog/medias/featureimages/14.jpg","891ea5f9186f889adef7b215d9be9948"],["/liujunblog/medias/featureimages/15.jpg","3cf1acc3d317690beae0520a1e606b30"],["/liujunblog/medias/featureimages/16.jpg","403a5973092edf7b1fc9cfb809ed4b05"],["/liujunblog/medias/featureimages/17.jpg","a88c2a1cc175f75b8b60f3224026b4de"],["/liujunblog/medias/featureimages/18.jpg","d8104647c594f21438cbc17331c57025"],["/liujunblog/medias/featureimages/19.jpg","86258814e4374b85adac9bd8235ad110"],["/liujunblog/medias/featureimages/2.jpg","d2f7104d393ee322de0cba7313eddf74"],["/liujunblog/medias/featureimages/20.jpg","0ec7a7cc344f3d47dbc556ea312a365f"],["/liujunblog/medias/featureimages/21.jpg","7202402f259237ea1f3f6bb82d208888"],["/liujunblog/medias/featureimages/22.jpg","6b1b1da789eecd376a5e6843314f26ad"],["/liujunblog/medias/featureimages/23.jpg","95ea042be75c28794ddca649388ad3c7"],["/liujunblog/medias/featureimages/24.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/liujunblog/medias/featureimages/25.jpg","306003d8042084347393c395cf75c56d"],["/liujunblog/medias/featureimages/26.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/liujunblog/medias/featureimages/27.jpg","4cce4149d398bae2604996c73b6ca8cf"],["/liujunblog/medias/featureimages/28.jpg","268d17eb58cd014f6763a21bf0dd95cd"],["/liujunblog/medias/featureimages/29.jpg","5cafd4bf02f4f755df8a890a411cdcb3"],["/liujunblog/medias/featureimages/3.jpg","afcee76cc47ff729c484202e201cafd4"],["/liujunblog/medias/featureimages/30.jpg","8f21741323b67ca21fcbd740ad921898"],["/liujunblog/medias/featureimages/31.jpg","7eb8adb53ad6f13ab75856fd33d046ea"],["/liujunblog/medias/featureimages/32.jpg","e7699760a5c8f2213077ced4526e9734"],["/liujunblog/medias/featureimages/33.jpg","08d1f3ca19ce285bb3ea6fde68e50bef"],["/liujunblog/medias/featureimages/34.jpg","a7e59e3f9f8416613b720d64812c3797"],["/liujunblog/medias/featureimages/35.jpg","8abfe5f50f26b9e1454f566f70048b8b"],["/liujunblog/medias/featureimages/36.jpg","d4702786d6babe71f73f40d23443744b"],["/liujunblog/medias/featureimages/37.jpg","ee60d58f83933dfc1ac8e756bb009239"],["/liujunblog/medias/featureimages/38.jpg","0eaa28b155e5cb36465c8956e484ea1d"],["/liujunblog/medias/featureimages/39.jpg","f187773712edf0b8d08a5c503a5c4511"],["/liujunblog/medias/featureimages/4.jpg","ddd80ccca8d84079255bbfbf4244debd"],["/liujunblog/medias/featureimages/40.jpg","1861c741ca70b5dd915d0ab77f1f1060"],["/liujunblog/medias/featureimages/41.jpg","210e101723fb4d3d2b265401c399b5f8"],["/liujunblog/medias/featureimages/42.jpg","341701e964c33cea308cfc020daa8e28"],["/liujunblog/medias/featureimages/43.jpg","65acd3dc07b0f79fb8f145afff7278a3"],["/liujunblog/medias/featureimages/44.jpg","442fc8bbafa23ae28f4ca9507a04dcde"],["/liujunblog/medias/featureimages/45.jpg","f9e38810a14afae00c1ae463caf38066"],["/liujunblog/medias/featureimages/46.jpg","b5a0aa594a0618cfd6ab734ccbc65d12"],["/liujunblog/medias/featureimages/47.jpg","9c2ae5a83d579f919971bd258d1ff46c"],["/liujunblog/medias/featureimages/48.jpg","8aac59005423b76214e25ed1dcefa527"],["/liujunblog/medias/featureimages/5.jpg","eeb46fbd8f9c6999a2f3fbdcf34e8b3e"],["/liujunblog/medias/featureimages/6.jpg","ae4562052cf07bc1912d5fd90e00b2ce"],["/liujunblog/medias/featureimages/7.jpg","af5b8a1b0fbab59e68a69005b2a0eeb7"],["/liujunblog/medias/featureimages/8.jpg","6d9136c0bf542e136dd70a6a7c97521b"],["/liujunblog/medias/featureimages/9.jpg","52e8f9aca543d2d4838c14bce33ecee1"],["/liujunblog/medias/icp.png","60aa047315ba11596d9f954900c86fdb"],["/liujunblog/medias/images/01.jpg","df3a6be5078170d97b0fa7af440c00d5"],["/liujunblog/medias/images/02.jpg","e48d5fab83ae2f90e2e6f0eef22ec85c"],["/liujunblog/medias/images/03.jpg","01d3b8abfc97d822ef159033b3cec89f"],["/liujunblog/medias/logo.png","6fd306e0fb239e42ec8f82793e6ae6ee"],["/liujunblog/medias/reward/alipay.jpg","d701aed14a721d518b2e6c0161ae75e4"],["/liujunblog/medias/reward/wechat.png","1a43b0ff83befd980b81e4a778797ae4"],["/liujunblog/message/index.html","a726fdd0e7ad106680ef99f8266ee59e"],["/liujunblog/page/2/index.html","17db29b919549c3cc5499862ccb95584"],["/liujunblog/page/3/index.html","8356169a0c9429d91fbdfb891fde2d5e"],["/liujunblog/sw-register.js","82d88eec734a40edced20bc27c23034c"],["/liujunblog/tags/Linux/index.html","39444b748ca2b16faf2f24490196256f"],["/liujunblog/tags/Markdown/index.html","d3f799a802a8fa787b008068877e1366"],["/liujunblog/tags/Markdown/page/2/index.html","c5888b4bcda048f61081a4c743bd11f4"],["/liujunblog/tags/Typora/index.html","88d135c9c2b4edec27c48e0c712a73bf"],["/liujunblog/tags/Typora/page/2/index.html","5b6693e94ffad0b0c155b4844aab7043"],["/liujunblog/tags/index.html","5c6f3a526eaf415ddf2e865ed0084187"],["/liujunblog/tags/jQuery/index.html","3f23153c4c7dacafc99947c5c6944460"],["/liujunblog/tags/python/index.html","0f18b43772159a194372de5515ce9922"],["/liujunblog/tags/电脑维修/index.html","5ff007f6e14fa424a71b0be64ab61ce6"],["/liujunblog/tags/表单验证/index.html","28a5cfe9c46bf112ae467951f707be4e"],["/liujunblog/tags/表格/index.html","76b51be709eceb3dcb86f2d800ad3789"],["/liujunblog/tags/诗词/index.html","4fac0314e6c5bdfbe11d3a1db98f719b"],["/liujunblog/video/index.html","059fd79899ffcead180253cb20bf5346"]];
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
