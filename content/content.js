// ============================================
// CSDNGreener - 主入口与 URL 路由
// 迁移自原脚本的 (function(){...})() 入口
// ============================================

'use strict';

// 从博客文章/主页 URL 提取用户名（修复原脚本 username 未定义的问题）
function getBlogUsername() {
    const m = currentURL.match(/blog\.csdn\.net\/([^\/]+)/);
    return m ? m[1] : '';
}

// ============================================
// 应用配置（从原脚本 common(6) 提取，面板已迁移到 options 页）
// ============================================

// 应用版式
async function applyLayout() {
    const layout = (await configManager.get('layout')) || 'ai';
    layoutEngine.apply(layout);
}

// 应用文章页配置（侧栏定制、主题、背景、自动隐藏等）
async function applyArticleConfig() {
    const username = getBlogUsername();

    // 显示小店
    const shopValue = await configManager.get('display.shop');
    if (!shopValue) {
        $('#csdn-shop-window').hide();
        $('#csdn-shop-window-top').hide();
    }

    // 显示作者名片
    const authorCardValue = await configManager.get('sidebar.authorCard');
    if (authorCardValue) {
        $('#recommend-right').append($('#asideProfile').prop('outerHTML'));
        setTimeout(function () {
            $('#asideProfile').attr('style', 'margin-top: 8px; width: 300px;');
        }, 500);
    }

    // 强制白色主题
    const whiteThemeValue = await configManager.get('display.whiteTheme');
    if (whiteThemeValue) {
        $('.main_father').attr('style', 'background-image: none !important; background-color: #f5f6f7; background: #f5f6f7;');
        $('[href^="https://csdnimg.cn/release/phoenix/template/themes_skin/"]').attr('href', 'https://csdnimg.cn/release/phoenix/template/themes_skin/skin-technology/skin-technology-6336549557.min.css');
        $('#csdn-toolbar').removeClass('csdn-toolbar-skin-black');
        $('.csdn-logo').attr('src', '//csdnimg.cn/cdn/content-toolbar/csdn-logo.png?v=20200416.1');
        $('html').css('background-color', '#f5f6f7');
    }

    // 背景图
    const backgroundImage = await configManager.get('custom.backgroundImage');
    if (backgroundImage && backgroundImage !== '') {
        $('.main_father').attr('style', 'background-image:url(' + backgroundImage + ');background-attachment:fixed;background-size:100%;');
    }

    // 搜博主文章
    const searchBlogValue = await configManager.get('sidebar.searchBlog');
    if (searchBlogValue) {
        $('#recommend-right').append($('#asideSearchArticle').prop('outerHTML'));
        setTimeout(function () {
            $('#asideSearchArticle').attr('style', 'margin-top: 8px; width: 300px;');
            var i = $('#search-blog-words'),
                n = $('.btn-search-blog');
            i.keyup(function (t) {
                var key = t.keyCode;
                if (13 === key) {
                    var e = encodeURIComponent(i.val());
                    if (e) {
                        var s = '//so.csdn.net/so/search/s.do?q=' + e + '&t=blog&u=' + username;
                        window.open(s);
                    }
                }
            });
            n.on('click', function (t) {
                var q = encodeURIComponent(i.val());
                if (q) {
                    var e = '//so.csdn.net/so/search/s.do?q=' + q + '&t=blog&u=' + username;
                    window.open(e);
                }
                t.preventDefault();
            });
        }, 500);
    }

    // 最新文章
    const newArticleValue = await configManager.get('sidebar.newArticle');
    if (newArticleValue) {
        $('#recommend-right').append($('#asideNewArticle').prop('outerHTML'));
        setTimeout(function () {
            $('#asideNewArticle').attr('style', 'margin-top: 8px; width: 300px;');
        }, 0);
    }

    // 热门文章
    const hotArticleValue = await configManager.get('sidebar.hotArticle');
    if (hotArticleValue) {
        $('#recommend-right').append($('#asideHotArticle').prop('outerHTML'));
        setTimeout(function () {
            $('#asideHotArticle').attr('style', 'margin-top: 8px; width: 300px;');
            $('#asideHotArticle img').remove();
        }, 0);
    }

    // 最新评论
    const newCommentsValue = await configManager.get('sidebar.newComments');
    if (newCommentsValue) {
        $('#recommend-right').append($('#asideNewComments').prop('outerHTML'));
        setTimeout(function () {
            $('#asideNewComments').attr('style', 'margin-top: 8px; width: 300px;');
            $('.comment.ellipsis').attr('style', 'max-height: none;');
            $('.title.text-truncate').attr('style', 'padding: 0');
        }, 0);
    }

    // 分类专栏
    const categoryValue = await configManager.get('sidebar.category');
    if (!categoryValue) {
        setTimeout(function () {
            $('#asideCategory').remove();
            $('.kind_person').remove();
        }, 0);
    } else {
        $('#recommend-right').append($('#asideCategory').prop('outerHTML'));
        if ($('#asideCategory').length > 0) {
            $('.kind_person').remove();
        } else {
            $('.kind_person').attr('style', 'margin-top: 8px; width: 300px; height:255px;');
        }
        setTimeout(function () {
            $('#asideCategory').attr('style', 'margin-top: 8px; width: 300px; display:block !important;');
            $('a.flexible-btn').click(function () {
                $(this).parents('div.aside-box').removeClass('flexible-box');
                $(this).parents('p.text-center').remove();
            });
        }, 500);
    }

    // 目录
    const contentValue = await configManager.get('sidebar.content');
    if (!contentValue) {
        setTimeout(function () {
            $('.align-items-stretch.group_item').parent().remove();
        }, 0);
    }

    // 推荐文章
    const recommendArticleValue = await configManager.get('sidebar.recommendArticle');
    if (!recommendArticleValue) {
        setTimeout(function () {
            $('.recommend-list-box').remove();
        }, 0);
    } else {
        setTimeout(function () {
            $('.recommend-list-box').attr('style', 'margin-top: 8px; width: 300px; height:255px;');
        }, 0);
    }

    // 归档
    const archiveValue = await configManager.get('sidebar.archive');
    if (!archiveValue) {
        setTimeout(function () {
            $('#asideArchive').remove();
        }, 0);
    } else {
        $('#recommend-right').append($('#asideArchive').prop('outerHTML'));
        setTimeout(function () {
            $('#asideArchive').attr('style', 'margin-top: 8px; width: 300px; display:block !important;');
        }, 500);
    }

    // 自动靠左平铺
    const autoResizeValue = await configManager.get('display.autoResize');
    if (autoResizeValue) {
        let did = false;
        setInterval(function () {
            if (window.innerWidth < 1100) {
                $('.main_father').removeClass('justify-content-center');
                $('article').width(window.innerWidth - 150);
                styleManager.inject('auto-resize', `
                    main {
                        width: auto !important;
                        float: none !important;
                        max-width: 90vw;
                    }
                    main article img {
                        margin: 0 auto;
                        max-width: 100%;
                        object-fit: cover;
                    }
                `);
                did = true;
            } else {
                if (did === true) {
                    $('article').removeAttr('style');
                    did = false;
                }
            }
        }, 500);
    }

    // 自动隐藏顶栏
    const autoHideToolbarValue = await configManager.get('toolbar.autoHide');
    if (autoHideToolbarValue) {
        let windowTop = 0;
        $(window).scroll(function () {
            if (document.documentElement.scrollTop > 100) {
                let scrollS = $(this).scrollTop();
                if (scrollS >= windowTop) {
                    $('#csdn-toolbar').slideUp(100);
                    windowTop = scrollS;
                } else {
                    $('#csdn-toolbar').slideDown(100);
                    windowTop = scrollS;
                }
            }
        });
    }

    // 始终隐藏底栏
    const autoHideBottomBarValue = await configManager.get('bottomBar.alwaysHide');
    if (autoHideBottomBarValue) {
        $('#toolBarBox .left-toolbox').css({
            position: 'relative',
            left: '0px',
            bottom: '0',
            width: $('#toolBarBox').width() + 'px',
        });
        $(window).scroll(function () {
            $('#toolBarBox .left-toolbox').css({
                position: 'relative',
                left: '0px',
                bottom: '0',
                width: $('#toolBarBox').width() + 'px',
            });
        });
    }

    // 创作中心按钮
    const writeBlogValue = await configManager.get('toolbar.showWrite');
    if (!writeBlogValue) {
        $('.toolbar-btn-write').remove();
    }
}

// ============================================
// 页面清理（common 函数，移除面板注入部分）
// ============================================
function common(num, times) {
    var loop = setInterval(function () {
        --times;
        if (times <= 0) {
            clearInterval(loop);
        }
        if (num === 1) {
            // 查看更多
            $('.btn-readmore').removeClass('no-login');
            $('.btn-readmore').addClass('fans-read-more');
            $('.btn-readmore').removeAttr('href');
            $('.btn-readmore').removeAttr('target');
            $('.btn-readmore').removeAttr('rel');
            $('.btn-readmore').click();
            // 已登录用户展开评论
            try {
                document.getElementById('btnMoreComment').click();
            } catch (e) {}
            // 删除查看更多按钮
            $('#btnMoreComment').parent('div.opt-box').remove();
            // 展开内容
            $('div.comment-list-box').css('max-height', 'none');
            // 隐藏登录遮罩层和登录框
            $('.login-mark').hide();
            $('.login-box').hide();
        } else if (num === 2) {
            // 挡住评论的"出头推荐"
            if ($('.recommend-box').length > 1) {
                $('.recommend-box')[0].remove();
            }
            // 去除推广广告
            $("li[data-type='ad']").remove();

            // 应用所有复制增强功能
            copyEnhancer.applyAll();

            // 页头广告
            try {
                document.getElementsByClassName('column-advert-box')[0].style.display = 'none';
            } catch (e) {}
            // 自动检测是否有目录，如果没有则删除右边栏，文章居中
            if ($('.recommend-right_aside').html() && $('.recommend-right_aside').html().replace(/[\r\n]/g, '').replace(/(\s)/g, '') === '') {
                $('#rightAside').remove();
            } else if ($('.recommend-right_aside').html() && $('#recommend-right').html().replace(/[\r\n]/g, '').replace(/(\s)/g, '') === '') {
                $('#rightAside').remove();
            }
            // 登录按钮文字太多，修改
            $('a').each(function () {
                if ($(this).attr('href') === 'https://passport.csdn.net/account/login') {
                    $(this).html('登入');
                }
            });
            // 顶栏广告
            $('li').each(function () {
                let self = $(this);
                let dataType = self.attr('data-sub-menu-type');
                if (dataType === 'vip') {
                    self.remove();
                }
                let dataTitle = self.attr('title');
                if (dataTitle === '高价值源码课程分享' || dataTitle === '系统学习·问答·比赛' || dataTitle === '简单高效优惠的云服务') {
                    self.remove();
                }
            });
            // 顶栏VIP选项
            $('.toolbar-subMenu-box').find("[href='https://mall.csdn.net/vip']").parent().remove();

            // 清理顶部导航栏，只保留"博客"
            $('.toolbar-menus.csdn-toolbar-fl > li').each(function () {
                const $li = $(this);
                const text = $li.text().trim();
                if (text.indexOf('博客') === -1) {
                    $li.remove();
                }
            });
        } else if (num === 3) {
            // 论坛自动展开
            $('.js_show_topic').click();
        } else if (num === 5) {
            // 隐藏登录遮罩层和登录框
            $('.login-mark').hide();
            $('.login-box').hide();
        } else if (num === 7) {
            $('.me_r')[1].remove();
        } else if (num === 8) {
            // 顶部显示作者信息、评论复制按钮（改造：去掉 ClipboardJS，用 navigator.clipboard）
            $('.blog_container_aside').remove();
            $('.toolbox-left > .profile-attend').remove();

            // 标题消息提醒去除
            let title = document.title.replace(/^\(.*?\)/g, '');
            document.title = title;
            // 评论复制按钮
            $('.new-opt-box.new-opt-box-bg').prepend('<a class="btn btn-report btn-copy">复制评论</a><span class="btn-bar"></span>');
            $('.btn-copy').off('click').on('click', function () {
                const text = $(this).parent().parent().find('.new-comment').text();
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(function () {
                        $('.btn-copy').html('成功');
                        setTimeout(function () { $('.btn-copy').html('复制评论'); }, 1000);
                    }).catch(function () {
                        $('.btn-copy').html('失败，请手动复制');
                        setTimeout(function () { $('.btn-copy').html('复制评论'); }, 1000);
                    });
                }
            });
        } else if (num === 9) {
            // 删除 CSDN LOGO 悬浮后的二维码
            $('.toolbar-subMenu > img').parent().remove();
        }
    }, 100);
}

// ============================================
// 主路由
// ============================================
async function main() {
    Logger.log('CSDNGreener V' + version + ' 开始工作');

    progressor.init();

    // 应用版式
    await applyLayout();

    setTimeout(async function () {
        var blockURL = currentURL.split('/').length;
        var main = /(www\.csdn\.net\/)$/;
        var mainNav = /nav/;
        var article = /article/;
        var bbs = /bbs\.csdn\.net/;
        var blog = /blog\.csdn\.net/;
        var blog2 = /\/article\/list\//;
        var download = /download\.csdn\.net/;
        var login = /passport\.csdn\.net/;
        var zone = /me\.csdn\.net/;
        var mp = /mp\.csdn\.net/;
        var article_month = /article\/month/;
        var link = /link\.csdn\.net/;
        var blink = /blink\.csdn\.net/;

        // 初始化广告清理器
        adCleaner.clear();

        // 添加通用头部广告
        adCleaner.addCategory('header');

        // 新通知小圆点（未登录才消掉）
        if ($('.userinfo a').text() === '登录/注册') {
            adCleaner.add('#msg-circle');
        }

        if (main.test(currentURL) || mainNav.test(currentURL)) {
            Logger.log('正在优化主页体验...');

            adCleaner.addCategory('homepage');

            $('.feed_company').parent().remove();
            $('.toolbar-subMenu-box').find("[href='https://mall.csdn.net/vip']").parent().remove();

            adCleaner.clean(10);

            setTimeout(function () {
                $('.toolbar-menus.csdn-toolbar-fl > li').each(function () {
                    const $li = $(this);
                    const text = $li.text().trim();
                    if (text.indexOf('博客') === -1) {
                        $li.remove();
                    }
                });
            }, 500);

            common(9, 10);

            adCleaner.startContinuousCleaning(3);
            adCleaner.startContinuousCleaning(1);
        } else if ((blog.test(currentURL) && blockURL === 4) || blog2.test(currentURL)) {
            Logger.log('正在优化个人博客主页体验...');

            adCleaner.addCategories(['homepage', 'blogHome']);
            adCleaner.clean(10);

            adCleaner.startContinuousCleaning(3);
            adCleaner.startContinuousCleaning(1);
        } else if (article.test(currentURL) && !mp.test(currentURL) && !article_month.test(currentURL)) {
            Logger.log('正在优化阅读体验...');

            // 注入设置按钮
            injectSettingsButton();

            // 添加文章页广告
            adCleaner.addCategories(['sidebar', 'article', 'footer', 'modal']);
            adCleaner.clean(10);

            setTimeout(function () {
                $('.btn-read-reply').click();
                $('.sidetool-writeguide-box').remove();
            }, 1500);

            // 主动加入右侧栏
            if ($('.recommend-right').length === 0 && $('#rightAside').length === 0) {
                $('#mainBox').after('<div class="recommend-right  align-items-stretch clearfix" id="rightAside"><aside class="recommend-right_aside"><div id="recommend-right" style="height: 100%; position: fixed; top: 52px; overflow: scroll;"></div></aside></div>');
            }

            // 上栏按钮删除
            $(".toolbar-menus > li > a:contains('专栏课程')").parent().remove();
            $(".toolbar-menus > li > a:contains('插件')").parent().remove();
            $(".toolbar-menus > li > a:contains('认证')").parent().remove();

            // 应用复制增强功能
            copyEnhancer.fixCopyRestrictions();

            // 保存csdn的网页再次打开会自动跳转到首页
            $('[onerror]').remove();
            // CSDN重定向外链不能在新的窗口跳转
            $('#article_content a[href]').attr('target', '_blank');
            // 取消代码折叠
            $('.look-more-preCode').click();
            // 询问推荐是否有意义的问卷调查
            $('#recommendNps').remove();

            // 判断未登录删除无用按钮
            if ($('.toolbar-btn-loginfun').text() === '登录') {
                $("a:contains('消息')").parent().parent()[0].remove();
                $('.toolbar-btn-collect').remove();
                $('.toolbar-btn-write').remove();
                $('.toolbar-btn-mp').remove();
            }
            $("a:contains('会员12.12')").parent().remove();
            $('.toolbar-btn-vip').remove();

            // 应用文章页配置（侧栏、主题、背景等）
            applyArticleConfig();

            // 注入推荐内容快速开关
            injectRecommendToggle();

            // 评论
            common(1, 30);
            // 其它（包括复制增强）
            common(2, 20);
            // 顶部显示作者信息
            common(8, 1);
            // 博客及主页优化
            common(9, 10);

            adCleaner.startContinuousCleaning(2);
            adCleaner.startContinuousCleaning(3);
        } else if (bbs.test(currentURL)) {
            Logger.log('正在优化论坛体验...');

            adCleaner.addCategories(['bbs', 'footer', 'modal']);
            adCleaner.clean(10);

            common(3, 50);

            adCleaner.startContinuousCleaning(3);
        } else if (download.test(currentURL)) {
            Logger.log('正在优化下载页体验...');

            adCleaner.addCategory('download');
            adCleaner.clean(10);

            adCleaner.startContinuousCleaning(3);
        } else if (login.test(currentURL)) {
            Logger.log('正在优化登录页体验...');

            loginGuard.autoBack();

            adCleaner.addCategory('login');
            adCleaner.clean(10);

            adCleaner.startContinuousCleaning(3);
        } else if (zone.test(currentURL)) {
            Logger.log('正在优化个人空间体验...');

            adCleaner.clean(10);

            common(7, 10);

            adCleaner.startContinuousCleaning(3);
        } else if (blink.test(currentURL)) {
            Logger.log('正在优化个人动态体验...');
        } else if (link.test(currentURL)) {
            // 跳过 CSDN 的 link 页面
            var url = new URL(window.location.href);
            var target = url.searchParams.get('target');
            if (target) {
                window.location.href = target;
            }
        } else {
            Logger.log('正在尝试优化当前页面...');

            $('.readmore_btn').click();

            adCleaner.addCategories(['homepage', 'sidebar', 'article', 'footer', 'blogHome', 'bbs', 'download', 'cloud']);

            $('.feed_company').parent().remove();
            $('.fouce_close_btn').click();

            adCleaner.clean(10);
        }

        setTimeout(function () {
            progressor.done();
        }, 0);

        // 使用 CopyEnhancer 增强代码复制功能
        copyEnhancer.enhanceCodeCopy();

        // 首次使用提示
        maybeShowWelcomeTip();
    }, 0);
}

main();
