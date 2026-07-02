/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/liujunblog/2018/09/07/typora-vue-theme-zhu-ti-jie-shao/index.html","63aa30f8bb93b0f68ba846bfd0ae5786"],["/liujunblog/2022/03/11/zhuang-shi-qi-1/index.html","bc2f612da8bdb5000ef89e6bbdcc4ea1"],["/liujunblog/2022/03/11/zhuang-shi-qi-2/index.html","fb299c4cb673949079b163082afe59d5"],["/liujunblog/2022/06/26/book/index.html","c9cc69976b1de32a27ca9c24ae535a0d"],["/liujunblog/2022/06/26/paper/index.html","2ddd8471247d8fc3ec530b3a08371b2a"],["/liujunblog/2022/06/26/postname/index.html","30a1053f133fe29316ba9f68bb1370f5"],["/liujunblog/2022/06/26/test/1656170529448.png","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/2022/06/26/test/1656170968719.png","891ea5f9186f889adef7b215d9be9948"],["/liujunblog/2022/06/26/test/1656170975609.png","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/2022/06/26/test/1656171152326.png","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/2022/06/26/test/index.html","40fc7c2b3c9ae3bf64a0b5c07befe324"],["/liujunblog/2022/06/27/markdown-establish-table/index.html","86fec2afa6f24e24abbab34e26b2564d"],["/liujunblog/2022/06/27/python-multithreading/index.html","b6d5e4692705eef4e350f5f874afa266"],["/liujunblog/2022/06/27/shi-ci-chuang-zuo/index.html","90cf8e5f135ed1a7c627fb54134a44e0"],["/liujunblog/2022/06/27/xing-qu-yu-ji-neng-fu-ben/index.html","7d7236c117737157306eeba219b7ef62"],["/liujunblog/2022/06/27/xing-qu-yu-ji-neng/index.html","fead9197638ef2a977f9babd8a718046"],["/liujunblog/2022/06/29/helloqin/index.html","83bf1b715e5af2a330331131d1444a1b"],["/liujunblog/2022/07/12/di-01-zhang-zhun-bei-gong-zuo/index.html","89f4caa4e6e763ffed12a453cc3262f4"],["/liujunblog/2022/07/12/di-02-zhang-python-yu-fa-ji-chu-ipython-he-jupyter-notebooks/index.html","c3c9e32605eee2ef8b9c9b4f826cd811"],["/liujunblog/2022/07/12/di-03-zhang-python-de-shu-ju-jie-gou-han-shu-he-wen-jian/index.html","ea9659092525b455913fd1153913aa82"],["/liujunblog/2022/07/12/di-04-zhang-numpy-ji-chu-shu-zu-he-shi-liang-ji-suan/index.html","c699e5456dae9c10df973f8bd9309624"],["/liujunblog/2022/07/12/di-05-zhang-pandas-ru-men/index.html","36d2cdeae8f98acad039845f102f49b3"],["/liujunblog/2022/07/12/di-06-zhang-shu-ju-jia-zai-cun-chu-yu-wen-jian-ge-shi/index.html","ef96f07d23c00fba0143bbc6d1cea6c5"],["/liujunblog/2022/07/12/di-07-zhang-shu-ju-qing-xi-he-zhun-bei/index.html","f1753212aaf02940e269df1da0af665e"],["/liujunblog/2022/07/12/di-08-zhang-shu-ju-gui-zheng-ju-he-he-bing-he-chong-su/index.html","76c1c534ffe18a79bef6952cd5886ab7"],["/liujunblog/2022/07/12/di-09-zhang-hui-tu-he-ke-shi-hua/index.html","6ce554a36d15d238ec8d0f3e1a172b74"],["/liujunblog/2022/07/12/di-10-zhang-shu-ju-ju-he-yu-fen-zu-yun-suan/index.html","a41ee8b3cb6dd5726ebb64a90c1f49cb"],["/liujunblog/2022/07/12/di-11-zhang-shi-jian-xu-lie/index.html","13f03fe53929f91e647a5ee018f633cc"],["/liujunblog/2022/07/12/di-12-zhang-pandas-gao-ji-ying-yong/index.html","bf6bbdc7c7c18d498eed0b4ffa43dd14"],["/liujunblog/2022/07/12/di-13-zhang-python-jian-mo-ku-jie-shao/index.html","e44806c1b164771714f43046be671fc4"],["/liujunblog/2022/07/12/di-14-zhang-shu-ju-fen-xi-an-li/index.html","4af16b46758b5737af7c5aedffe65018"],["/liujunblog/2022/07/12/fu-lu-a-numpy-gao-ji-ying-yong/index.html","df5688cf2ba25277c051ee61c2503764"],["/liujunblog/2022/07/12/fu-lu-b-geng-duo-guan-yu-ipython-de-nei-rong-wan/index.html","c181441a659f0b010f5670a5d5c01774"],["/liujunblog/2022/07/12/python3/index.html","22e94cdb5ffcbcefd187742efe461daf"],["/liujunblog/2022/07/12/python4/index.html","a7e114b0bf5bbc8858f6be90164d7595"],["/liujunblog/2022/07/12/shell-bian-liang/index.html","8d5e8695f76507667696f82ac063c776"],["/liujunblog/2023/08/20/hello-world-fu-ben/index.html","f2caec7c4f01d79aa7dc80e07ca9859b"],["/liujunblog/2023/08/20/hello-world/index.html","414071bc21bd341babacc1c7e2467155"],["/liujunblog/2023/08/20/lizi2-2/index.html","29a4d890b1eb1b432d622bd5085447b6"],["/liujunblog/2023/08/20/test-figure/index.html","8b2937fc858c1d3b519359be5a2f512a"],["/liujunblog/404/index.html","89a2af7108f9ed600243aaa85f112869"],["/liujunblog/Research/index.html","e14900d5579f91005ae1aafbc34b8da2"],["/liujunblog/Resume/Python-Multithreading.html","8ed4966919abb3f00d585003b19137aa"],["/liujunblog/Resume/index.html","6dee1a6a2696a5db94ecdc026b38962a"],["/liujunblog/about/index.html","57ddd62f27d80aa26700f46e4555d64d"],["/liujunblog/archives/2018/09/index.html","907d80a3d36362dd23361b40fc3dd5db"],["/liujunblog/archives/2018/index.html","ef9d3360cc922ecd78c8d909b2621fd5"],["/liujunblog/archives/2022/03/index.html","7dd66eff3be5af8e36fe2118e33fbd7d"],["/liujunblog/archives/2022/06/index.html","6c28e887bf933252014da6a7fc9e3f86"],["/liujunblog/archives/2022/07/index.html","533dfad9347eed29721a4905b4511048"],["/liujunblog/archives/2022/07/page/2/index.html","b52d28ec5644ba1a53e81cafbacb9ccf"],["/liujunblog/archives/2022/index.html","fffbbe0ade366ee3ad5814e59047447a"],["/liujunblog/archives/2022/page/2/index.html","af4cec8f67f3e4273199747167b901e0"],["/liujunblog/archives/2022/page/3/index.html","1574c24608b7cf72c4825134c92e2d68"],["/liujunblog/archives/2023/08/index.html","9ef83f3c77d94ddd52b44969b324004b"],["/liujunblog/archives/2023/index.html","a3199e2e0b0d99b640c529be48cea1bd"],["/liujunblog/archives/index.html","7e12acbf6a07b8d9c75be4a44991a709"],["/liujunblog/archives/page/2/index.html","a38760082a19aa3e662ffaefbfd6757b"],["/liujunblog/archives/page/3/index.html","a46a2657b2112863f995c8f3ff654c4b"],["/liujunblog/asset/eb000246c28bd59257e86db29bed6ea.jpg","16315f6dad3ab2ef0f442599be8734f8"],["/liujunblog/asset/galleries/index.html","5a05bc69448a8b1cb822bf513e3e0496"],["/liujunblog/asset/motto.jpg","6513fad0eb8349853ca07ca2b45fca8b"],["/liujunblog/asset/电脑1.jpg","1cb380560575e7e4a77fc6746206beee"],["/liujunblog/asset/电脑2.jpg","9a8e6960b54a0ad2ba355706ff2224ad"],["/liujunblog/asset/简历/888_页面_1.jpg","8f3c9f6a5411e4caa377250cbab866c3"],["/liujunblog/asset/简历/888_页面_1.png","6b2fa9e21056f8ff96a51bb08770e84d"],["/liujunblog/asset/简历/888_页面_3.jpg","903a933ade65050b4ff50261f7d93c78"],["/liujunblog/asset/简历/888_页面_3.png","ee42524a0d5d5f02ec29691d75f6abb1"],["/liujunblog/asset/简历/888_页面_4.jpg","292477159c6711f12816e4b99cc6002a"],["/liujunblog/asset/简历/888_页面_4.png","01011ccd7d8825bc94890ffbb297862a"],["/liujunblog/asset/简历/刘俊个人简历_page-0001.jpg","26aa9e91ca9c2fddb888f8d8400389b4"],["/liujunblog/asset/简历/刘俊个人简历_page-0002.jpg","3c3a1a537a1bac4ba397cf164ef9c120"],["/liujunblog/asset/简历/刘俊个人简历_page-0003.jpg","bcf296e566047fa0c00a9c4716dc23d9"],["/liujunblog/asset/简历/刘俊个人简历_page-0004.jpg","70b5f94598821141497e75e17075135e"],["/liujunblog/asset/简历/刘俊个人简历_page-0005.jpg","d63cd9863f6bad7e5abd11a17db40d77"],["/liujunblog/asset/简历/刘俊个人简历_page-0006.jpg","f528a6a1423145905583ba4616a4727e"],["/liujunblog/asset/简历/刘俊个人简历_page-0007.jpg","c9696751a08a4dafdcfa1173b1a807b0"],["/liujunblog/asset/简历/刘俊个人简历_page-0008.jpg","3b908af1c123e80be91e14238f1606bf"],["/liujunblog/asset/简历/刘俊个人简历_page-0009.jpg","7d153e300a4b9a3d3a747fe0634437f3"],["/liujunblog/asset/简历/刘俊个人简历_page-0010.jpg","27462b1b653580b6d71d1244687e5e9b"],["/liujunblog/asset/简历/刘俊个人简历_page-0011.jpg","abe025dc32fd101f6f954973921b012b"],["/liujunblog/asset/简历/刘俊个人简历_page-0012.jpg","50f26e43c842ade85dca4b8cd8474d2c"],["/liujunblog/asset/简历/刘俊个人简历_page-0013.jpg","1eb050c47055fa7be91692831b125c91"],["/liujunblog/asset/诗词1.jpg","1dfac750f127eb506ad5c8f9e5e80a0d"],["/liujunblog/asset/诗词2.jpg","7f334e20931ebe5ce891355fd94094ba"],["/liujunblog/categories/Diary/Games/index.html","d12c9369f0e0e3feaf7f53f49e51a8db"],["/liujunblog/categories/Diary/PlayStation/index.html","fb6f622891b9fa5823e650cc997c9f0a"],["/liujunblog/categories/Diary/index.html","17e50f4ad7646f6c0c9ff2cd05ad202f"],["/liujunblog/categories/Life/index.html","8e0b11a91183de515cdb0686f5aefb53"],["/liujunblog/categories/Linux/index.html","f3af877b50cf2136d9f684c8f7510eb9"],["/liujunblog/categories/index.html","c1a15b6466f1e9b711ca62400a74257d"],["/liujunblog/categories/python/index.html","918216c9d202cc1f902b09d8cfa8c947"],["/liujunblog/categories/python/page/2/index.html","70abc24fd8698f3b9804fa7ac462264a"],["/liujunblog/categories/python/学习/index.html","d0e42488f7a8259e113b4a48d94d7661"],["/liujunblog/categories/兴趣与技能/index.html","3d1bd2df02a146376a51f8e2d1541afe"],["/liujunblog/categories/学习/index.html","bfa1acfc6172886c3b39ffe34939ce93"],["/liujunblog/categories/科研/index.html","73ed58f6b5c78561dba6cb2db45d8aff"],["/liujunblog/categories/诗词创作/index.html","70e28c43dc27d51e4c1d7639524be1b5"],["/liujunblog/contact/index.html","238fa174b5e57f24bed61ea209004c16"],["/liujunblog/css/barrager.css","c3faa9826b45bdd738e401f0a9c4192f"],["/liujunblog/css/bb.css","a13497fcf67377687248cad43633417c"],["/liujunblog/css/gallery.css","995e260b3cd2e85de9f9892b11239361"],["/liujunblog/css/gitment.css","dcd15488193705c273213e72e5ebb7ce"],["/liujunblog/css/matery.css","ef7944e8f33588d03638e3ca690ef6f5"],["/liujunblog/css/my-gitalk.css","3de42b649a2216cc9bbee350cde6a7e0"],["/liujunblog/css/my.css","c4ad2103f0a537e360bd16650e547b22"],["/liujunblog/favicon.png","bb44feefd80d6541316f0a21cb5cb824"],["/liujunblog/friends/index.html","9cb4ac90408ce42ad7a28ae797a26b45"],["/liujunblog/galleries/index.html","9a70cb0edb40c817a1b82a3b933a6111"],["/liujunblog/images/0.jpg","f751cba3a4cd6381611bb4ec97d35e77"],["/liujunblog/images/1.jpg","d440f1a8faa3af050511b79ae30a10b0"],["/liujunblog/images/10.jpg","daaa0bfde5bade9fd47a9828a89c1044"],["/liujunblog/images/11.jpg","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/images/12.jpg","df9abf1fa933cee751d211828c35e4f5"],["/liujunblog/images/13.jpg","677c90f32232dd162b9c504ff176b100"],["/liujunblog/images/14.jpg","891ea5f9186f889adef7b215d9be9948"],["/liujunblog/images/15.jpg","3cf1acc3d317690beae0520a1e606b30"],["/liujunblog/images/16.jpg","403a5973092edf7b1fc9cfb809ed4b05"],["/liujunblog/images/17.jpg","a88c2a1cc175f75b8b60f3224026b4de"],["/liujunblog/images/18.jpg","d8104647c594f21438cbc17331c57025"],["/liujunblog/images/19.jpg","86258814e4374b85adac9bd8235ad110"],["/liujunblog/images/2.jpg","d2f7104d393ee322de0cba7313eddf74"],["/liujunblog/images/20.jpg","0ec7a7cc344f3d47dbc556ea312a365f"],["/liujunblog/images/21.jpg","7202402f259237ea1f3f6bb82d208888"],["/liujunblog/images/22.jpg","6b1b1da789eecd376a5e6843314f26ad"],["/liujunblog/images/23.jpg","95ea042be75c28794ddca649388ad3c7"],["/liujunblog/images/24.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/liujunblog/images/25.jpg","306003d8042084347393c395cf75c56d"],["/liujunblog/images/26.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/liujunblog/images/27.jpg","4cce4149d398bae2604996c73b6ca8cf"],["/liujunblog/images/28.jpg","268d17eb58cd014f6763a21bf0dd95cd"],["/liujunblog/images/29.jpg","5cafd4bf02f4f755df8a890a411cdcb3"],["/liujunblog/images/3.jpg","afcee76cc47ff729c484202e201cafd4"],["/liujunblog/images/30.jpg","8f21741323b67ca21fcbd740ad921898"],["/liujunblog/images/31.jpg","7eb8adb53ad6f13ab75856fd33d046ea"],["/liujunblog/images/32.jpg","e7699760a5c8f2213077ced4526e9734"],["/liujunblog/images/33.jpg","08d1f3ca19ce285bb3ea6fde68e50bef"],["/liujunblog/images/34.jpg","a7e59e3f9f8416613b720d64812c3797"],["/liujunblog/images/35.jpg","8abfe5f50f26b9e1454f566f70048b8b"],["/liujunblog/images/36.jpg","d4702786d6babe71f73f40d23443744b"],["/liujunblog/images/37.jpg","ee60d58f83933dfc1ac8e756bb009239"],["/liujunblog/images/38.jpg","0eaa28b155e5cb36465c8956e484ea1d"],["/liujunblog/images/39.jpg","f187773712edf0b8d08a5c503a5c4511"],["/liujunblog/images/4.jpg","ddd80ccca8d84079255bbfbf4244debd"],["/liujunblog/images/40.jpg","1861c741ca70b5dd915d0ab77f1f1060"],["/liujunblog/images/41.jpg","210e101723fb4d3d2b265401c399b5f8"],["/liujunblog/images/42.jpg","341701e964c33cea308cfc020daa8e28"],["/liujunblog/images/43.jpg","65acd3dc07b0f79fb8f145afff7278a3"],["/liujunblog/images/44.jpg","442fc8bbafa23ae28f4ca9507a04dcde"],["/liujunblog/images/45.jpg","f9e38810a14afae00c1ae463caf38066"],["/liujunblog/images/46.jpg","b5a0aa594a0618cfd6ab734ccbc65d12"],["/liujunblog/images/47.jpg","9c2ae5a83d579f919971bd258d1ff46c"],["/liujunblog/images/48.jpg","8aac59005423b76214e25ed1dcefa527"],["/liujunblog/images/5.jpg","eeb46fbd8f9c6999a2f3fbdcf34e8b3e"],["/liujunblog/images/6.jpg","ae4562052cf07bc1912d5fd90e00b2ce"],["/liujunblog/images/7.jpg","af5b8a1b0fbab59e68a69005b2a0eeb7"],["/liujunblog/images/8.jpg","6d9136c0bf542e136dd70a6a7c97521b"],["/liujunblog/images/9.jpg","52e8f9aca543d2d4838c14bce33ecee1"],["/liujunblog/index.html","3568afbe1b6d684c55b77940a4920391"],["/liujunblog/interests_and_skills/index.html","de27129e6b976938e30952ed5dad41ca"],["/liujunblog/js/crypto-js.js","60ab5dbd46dfa34dfef3c1548a22a978"],["/liujunblog/js/gallery-encrypt.js","84a2c90b15a9313ca9a29ef49e70ba3d"],["/liujunblog/js/jquery.barrager.js","1c84c8e84cd2f94bdb222c75f0638bb6"],["/liujunblog/js/matery.js","c2d4306a24948ffd6f7f853449c2e44b"],["/liujunblog/js/search.js","7eca48f0950d5e0a2e04b65964c34d2f"],["/liujunblog/libs/animate/animate.min.css","178b651958ceff556cbc5f355e08bbf1"],["/liujunblog/libs/aos/aos.css","04140612fb8b418cda27dee6ecf61042"],["/liujunblog/libs/aos/aos.js","9cc58a148779953a5ebe9360d6cf978c"],["/liujunblog/libs/aplayer/APlayer.min.css","fbe994054426fadb2dff69d824c5c67a"],["/liujunblog/libs/aplayer/APlayer.min.js","8f1017e7a73737e631ff95fa51e4e7d7"],["/liujunblog/libs/aplayer/Meting.min.js","c0e989e618a2c6f90f59fa1822941d75"],["/liujunblog/libs/awesome/css/all.css","fe11a3a32db7284d920063f21e7d3777"],["/liujunblog/libs/awesome/css/all.min.css","dfb8fc36e102730fddf78b5494eb0035"],["/liujunblog/libs/awesome/webfonts/fa-brands-400.ttf","0fbfc862056bad982c93ba51460e31d9"],["/liujunblog/libs/awesome/webfonts/fa-regular-400.ttf","35307505c129ab1f9173f7917b50756f"],["/liujunblog/libs/awesome/webfonts/fa-solid-900.ttf","ffc89d3ea2e2c3ba295689305f91ca78"],["/liujunblog/libs/awesome/webfonts/fa-v4compatibility.ttf","4bde6a62454b669bb0ce0448491a71d7"],["/liujunblog/libs/background/canvas-nest.js","a62fd97db8d4bce3a5e30406831e398d"],["/liujunblog/libs/background/ribbon-dynamic.js","eb6e9d5f62d717fa62445227883dc7b7"],["/liujunblog/libs/background/ribbon-refresh.min.js","6692e63df52b5230e673fc0a3aea5534"],["/liujunblog/libs/background/ribbon.min.js","52d83827dd2784a3d41b65694a6534e5"],["/liujunblog/libs/codeBlock/codeBlockFuction.js","1f379c32001349805cb987371cfccd1a"],["/liujunblog/libs/codeBlock/codeCopy.js","efa20c294ac279ca9c5a55e4299b80be"],["/liujunblog/libs/codeBlock/codeLang.js","dc4533be151964237f2a0006db27e5fa"],["/liujunblog/libs/codeBlock/codeShrink.js","ae277c5d8f8336fce64f89203b926d19"],["/liujunblog/libs/cryptojs/crypto-js.min.js","a39fc84fa7659e1d898bbcddf20aa989"],["/liujunblog/libs/dplayer/DPlayer.min.css","31ac9b1a5a7f018dcc9a0e0f66261c08"],["/liujunblog/libs/dplayer/DPlayer.min.js","472552604f19815d0a634bd3d953171e"],["/liujunblog/libs/echarts/echarts.min.js","b4af19a834bf7cd6435dd8e1ad24cc90"],["/liujunblog/libs/fancybox/fancybox.js","49a6b4d019a934bcf83f0c397eba82d8"],["/liujunblog/libs/fancybox/jquery.fancybox.css","a2d42584292f64c5827e8b67b1b38726"],["/liujunblog/libs/gitalk/gitalk.css","8476031a633732dff9875feae0890070"],["/liujunblog/libs/gitalk/gitalk.min.js","7152eaccbb4bfa6333e19971960018e9"],["/liujunblog/libs/gitment/gitment-default.css","46f304e637384c546f25b5ad90f0fe5a"],["/liujunblog/libs/gitment/gitment.js","2d64177544df22f08ccc1c86fc181e0e"],["/liujunblog/libs/instantpage/instantpage.js","47fcedd7bba8eb1ad3b035c8727f06b5"],["/liujunblog/libs/jqcloud/jqcloud-1.0.4.min.js","b5b4d1002ff256e9bed2b339f572dedc"],["/liujunblog/libs/jqcloud/jqcloud.css","978ed746c5673321fba8401ed6a536ac"],["/liujunblog/libs/jquery/jquery-3.6.0.min.js","8fb8fee4fcc3cc86ff6c724154c49c42"],["/liujunblog/libs/justifiedGallery/justifiedGallery.min.css","0eb3894f1fb48fbc54fbd2072b4372f8"],["/liujunblog/libs/justifiedGallery/justifiedGallery.min.js","f12e15ba020d049ba166af44960051c9"],["/liujunblog/libs/lightGallery/css/lightgallery.min.css","0ecaf59cd1b7e19f2a7b34683d32068c"],["/liujunblog/libs/lightGallery/fonts/lg.svg","2ec2cb2199d4d881e6a6ad86690f6add"],["/liujunblog/libs/lightGallery/fonts/lg.ttf","f4292655f93dd12d9b8e4fc067ef2489"],["/liujunblog/libs/lightGallery/fonts/lg.woff","1fbfd4bcffccb94e8e8a5ea70616b296"],["/liujunblog/libs/lightGallery/img/loading.gif","bbdac9cda255c54bfd809110aff87898"],["/liujunblog/libs/lightGallery/img/video-play.png","d672259b56b5dd1abdff3a98d87864e8"],["/liujunblog/libs/lightGallery/img/vimeo-play.png","a951123e4f7cb5d037a6a872f001a8af"],["/liujunblog/libs/lightGallery/img/youtube-play.png","6267452d4f9c32c7550cec6587f985d3"],["/liujunblog/libs/lightGallery/js/lightgallery-all.min.js","b4705ab663a9555d29fa69a3cf6bec0b"],["/liujunblog/libs/masonry/masonry.pkgd.min.js","520e46df77727aaf3d5e799ef241be02"],["/liujunblog/libs/materialize/materialize.min.css","3a5681d6939e48ba5038fbf8f9f244a2"],["/liujunblog/libs/materialize/materialize.min.js","87d84bf8b4cc051c16092d27b1a7d9b3"],["/liujunblog/libs/mermaid/mermaid.min.css","5e9cbdf9d18097fc1d4649670a5be633"],["/liujunblog/libs/mermaid/mermaid.min.js","ded87f243544923cd210927ca94ab13c"],["/liujunblog/libs/minivaline/MiniValine.js","bb0f8ed46503472ce77575f9db9dda93"],["/liujunblog/libs/others/TencentCaptcha.js","628af9af35fd7579c1b5f481f7a77aa0"],["/liujunblog/libs/others/busuanzi.pure.mini.js","4c9a89414b97bb2053ccc7cb83c83b6e"],["/liujunblog/libs/others/clicklove.js","6a3861c11c04010dd4de27c162cb8a83"],["/liujunblog/libs/others/sakura-half.js","d1cccaec887352d5fff341f873ee0210"],["/liujunblog/libs/others/sakura-reduce.js","c86b1fe1a4f144ec4784b13b17821869"],["/liujunblog/libs/others/sakura-small.js","d9a110e05f736ef48c93f05b45edd397"],["/liujunblog/libs/others/sakura.js","cb6251075cc14487276119b508cd68bf"],["/liujunblog/libs/others/snow.js","f320c79941e71f888b78084d8041e8d9"],["/liujunblog/libs/others/star.js","27343eec730d8dc904e90c898ee84824"],["/liujunblog/libs/prism/prism.min.css","4b60600e667d6e9c12c09847efad9212"],["/liujunblog/libs/prism/prism.min.js","c5836472f4637c9b4ab02b6f4eaf0bae"],["/liujunblog/libs/scrollprogress/scrollProgress.min.js","63212ebfb10736224d44bcda8a155278"],["/liujunblog/libs/share/css/share.min.css","a5d28161d70468ec2378da676284a34f"],["/liujunblog/libs/share/fonts/iconfont.eot","e83ffaa95463f987abe5db5bbbe303cc"],["/liujunblog/libs/share/fonts/iconfont.svg","6b3cbfae255ab1f2c1e8e8bfc80754d4"],["/liujunblog/libs/share/fonts/iconfont.ttf","9ac2cc5ae8616eb50c033525dc14a5eb"],["/liujunblog/libs/share/fonts/iconfont.woff","bf0fc2ec6e2a614635e0ab6e81d059ef"],["/liujunblog/libs/share/js/jquery.share.min.js","044c903516dd20036471d65d5269821c"],["/liujunblog/libs/share/js/social-share.min.js","7d8197222dcdbe0e7e645a605bf76851"],["/liujunblog/libs/tocbot/tocbot.css","e8f0173e7c5216e5359587a88a570b77"],["/liujunblog/libs/tocbot/tocbot.min.js","4d7b1dfb31f74b6d0701cf3120933597"],["/liujunblog/libs/twikoo/twikoo.all.min.js","feefb4c63d8eea58211ef6113d5ef163"],["/liujunblog/libs/typed/typed.js","477fdd6405150093080290d2e8153eac"],["/liujunblog/libs/valine/Valine.min.js","331401bbfbdcceabffa29e3507e00be4"],["/liujunblog/libs/valine/av-min.js","b3a0738d1144660f94741da963c1d268"],["/liujunblog/libs/waline/Waline.min.js","ed6cbbe9d1e40233030635398ed386aa"],["/liujunblog/masterpiece/index.html","ed8ad5c815250cd988f53911912026f8"],["/liujunblog/medias/avatar.jpg","415de4d5d462d6bd318c09824113e54e"],["/liujunblog/medias/banner/0.jpg","306003d8042084347393c395cf75c56d"],["/liujunblog/medias/banner/1.jpg","9269002d0873d0e0fe9c9384507a0f81"],["/liujunblog/medias/banner/2.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/liujunblog/medias/banner/3.jpg","8c7505b632239a7c4e39f1667c3928b0"],["/liujunblog/medias/banner/4.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/liujunblog/medias/banner/5.jpg","ac669fc927093822996b6bfbafc9c3a0"],["/liujunblog/medias/banner/6.jpg","a939c8c257fad2cf32ff4db949f6d578"],["/liujunblog/medias/barrager/0.png","f5d8318197ffd7ce9aacf308bf186c5e"],["/liujunblog/medias/barrager/1.png","ea244312d1bf53680470f3da4d308bb4"],["/liujunblog/medias/barrager/2.png","50e265a8acfea4b3bafd407dff4ceaba"],["/liujunblog/medias/barrager/close.png","ab45ca050318e57b6559bb3503bc19a1"],["/liujunblog/medias/comment_bg.png","04208f25e34b8f29f072efbb2e212c86"],["/liujunblog/medias/cover.jpg","1253d8cf7abf8e92af47bda2bf61bd84"],["/liujunblog/medias/featureimages/0.jpg","f751cba3a4cd6381611bb4ec97d35e77"],["/liujunblog/medias/featureimages/1.jpg","d440f1a8faa3af050511b79ae30a10b0"],["/liujunblog/medias/featureimages/10.jpg","daaa0bfde5bade9fd47a9828a89c1044"],["/liujunblog/medias/featureimages/11.jpg","c613fbd6f7fadb8e65fdae620d89d277"],["/liujunblog/medias/featureimages/12.jpg","df9abf1fa933cee751d211828c35e4f5"],["/liujunblog/medias/featureimages/13.jpg","677c90f32232dd162b9c504ff176b100"],["/liujunblog/medias/featureimages/14.jpg","891ea5f9186f889adef7b215d9be9948"],["/liujunblog/medias/featureimages/15.jpg","3cf1acc3d317690beae0520a1e606b30"],["/liujunblog/medias/featureimages/16.jpg","403a5973092edf7b1fc9cfb809ed4b05"],["/liujunblog/medias/featureimages/17.jpg","a88c2a1cc175f75b8b60f3224026b4de"],["/liujunblog/medias/featureimages/18.jpg","d8104647c594f21438cbc17331c57025"],["/liujunblog/medias/featureimages/19.jpg","86258814e4374b85adac9bd8235ad110"],["/liujunblog/medias/featureimages/2.jpg","d2f7104d393ee322de0cba7313eddf74"],["/liujunblog/medias/featureimages/20.jpg","0ec7a7cc344f3d47dbc556ea312a365f"],["/liujunblog/medias/featureimages/21.jpg","7202402f259237ea1f3f6bb82d208888"],["/liujunblog/medias/featureimages/22.jpg","6b1b1da789eecd376a5e6843314f26ad"],["/liujunblog/medias/featureimages/23.jpg","95ea042be75c28794ddca649388ad3c7"],["/liujunblog/medias/featureimages/24.jpg","9d5259c1c229c7b2a7ea813b5246ce26"],["/liujunblog/medias/featureimages/25.jpg","306003d8042084347393c395cf75c56d"],["/liujunblog/medias/featureimages/26.jpg","86b8effb2e19b0251f53a7dd8869dc8e"],["/liujunblog/medias/featureimages/27.jpg","4cce4149d398bae2604996c73b6ca8cf"],["/liujunblog/medias/featureimages/28.jpg","268d17eb58cd014f6763a21bf0dd95cd"],["/liujunblog/medias/featureimages/29.jpg","5cafd4bf02f4f755df8a890a411cdcb3"],["/liujunblog/medias/featureimages/3.jpg","afcee76cc47ff729c484202e201cafd4"],["/liujunblog/medias/featureimages/30.jpg","8f21741323b67ca21fcbd740ad921898"],["/liujunblog/medias/featureimages/31.jpg","7eb8adb53ad6f13ab75856fd33d046ea"],["/liujunblog/medias/featureimages/32.jpg","e7699760a5c8f2213077ced4526e9734"],["/liujunblog/medias/featureimages/33.jpg","08d1f3ca19ce285bb3ea6fde68e50bef"],["/liujunblog/medias/featureimages/34.jpg","a7e59e3f9f8416613b720d64812c3797"],["/liujunblog/medias/featureimages/35.jpg","8abfe5f50f26b9e1454f566f70048b8b"],["/liujunblog/medias/featureimages/36.jpg","d4702786d6babe71f73f40d23443744b"],["/liujunblog/medias/featureimages/37.jpg","ee60d58f83933dfc1ac8e756bb009239"],["/liujunblog/medias/featureimages/38.jpg","0eaa28b155e5cb36465c8956e484ea1d"],["/liujunblog/medias/featureimages/39.jpg","f187773712edf0b8d08a5c503a5c4511"],["/liujunblog/medias/featureimages/4.jpg","ddd80ccca8d84079255bbfbf4244debd"],["/liujunblog/medias/featureimages/40.jpg","1861c741ca70b5dd915d0ab77f1f1060"],["/liujunblog/medias/featureimages/41.jpg","210e101723fb4d3d2b265401c399b5f8"],["/liujunblog/medias/featureimages/42.jpg","341701e964c33cea308cfc020daa8e28"],["/liujunblog/medias/featureimages/43.jpg","65acd3dc07b0f79fb8f145afff7278a3"],["/liujunblog/medias/featureimages/44.jpg","442fc8bbafa23ae28f4ca9507a04dcde"],["/liujunblog/medias/featureimages/45.jpg","f9e38810a14afae00c1ae463caf38066"],["/liujunblog/medias/featureimages/46.jpg","b5a0aa594a0618cfd6ab734ccbc65d12"],["/liujunblog/medias/featureimages/47.jpg","9c2ae5a83d579f919971bd258d1ff46c"],["/liujunblog/medias/featureimages/48.jpg","8aac59005423b76214e25ed1dcefa527"],["/liujunblog/medias/featureimages/5.jpg","eeb46fbd8f9c6999a2f3fbdcf34e8b3e"],["/liujunblog/medias/featureimages/6.jpg","ae4562052cf07bc1912d5fd90e00b2ce"],["/liujunblog/medias/featureimages/7.jpg","af5b8a1b0fbab59e68a69005b2a0eeb7"],["/liujunblog/medias/featureimages/8.jpg","6d9136c0bf542e136dd70a6a7c97521b"],["/liujunblog/medias/featureimages/9.jpg","52e8f9aca543d2d4838c14bce33ecee1"],["/liujunblog/medias/icp.png","60aa047315ba11596d9f954900c86fdb"],["/liujunblog/medias/images/01.jpg","df3a6be5078170d97b0fa7af440c00d5"],["/liujunblog/medias/images/02.jpg","e48d5fab83ae2f90e2e6f0eef22ec85c"],["/liujunblog/medias/images/03.jpg","01d3b8abfc97d822ef159033b3cec89f"],["/liujunblog/medias/logo.png","6fd306e0fb239e42ec8f82793e6ae6ee"],["/liujunblog/medias/reward/alipay.jpg","d701aed14a721d518b2e6c0161ae75e4"],["/liujunblog/medias/reward/wechat.png","1a43b0ff83befd980b81e4a778797ae4"],["/liujunblog/message/index.html","65686217dd1ea26e70a4035065928f19"],["/liujunblog/page/2/index.html","c180adc5909068abb865c5d25e113c85"],["/liujunblog/page/3/index.html","c039657893724dab53e8028a1440018f"],["/liujunblog/sw-register.js","9365e36887e12819c26aecf7229d0f7a"],["/liujunblog/tags/Linux/index.html","d2f9d2f9a9bf75598eae44806159088b"],["/liujunblog/tags/Markdown/index.html","c58b93c02513d82f7807ed72966fddca"],["/liujunblog/tags/Markdown/page/2/index.html","81b6ac2acfaea6250bf737d222afeb11"],["/liujunblog/tags/Typora/index.html","542f343965fe156c11fb794c0fe46399"],["/liujunblog/tags/Typora/page/2/index.html","b21a02f7a90e1c7ae76a131f9f161da7"],["/liujunblog/tags/index.html","363a7630b255c1ebaf62f78134fd5002"],["/liujunblog/tags/jQuery/index.html","7f12000d0923660192ed17e282d44690"],["/liujunblog/tags/python/index.html","fe5d830f195140aa0c1a8776931b7f70"],["/liujunblog/tags/电脑维修/index.html","f2a33e1826eb5278f469594b5c20292e"],["/liujunblog/tags/表单验证/index.html","6b98ad882204eae5d3a088751597c6d8"],["/liujunblog/tags/表格/index.html","8397c9d483428e8f2fff3091fdc0dd9c"],["/liujunblog/tags/诗词/index.html","074625c24fc8e095b096f71d7c0cd8d6"],["/liujunblog/video/index.html","6100781e2c92cd15474fb9a426f71659"]];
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
