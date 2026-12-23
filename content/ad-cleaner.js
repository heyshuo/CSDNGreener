// ============================================
// CSDNGreener - 广告清理系统
// 迁移自原脚本的 AD_SELECTORS + AdCleaner
// ============================================

'use strict';

// CSDN 知道文章页入口：静态占位和 CknowBlog 动态输入条
const CKNOW_BLOG_AI_SELECTORS = [
    '.cknow-ai-box',
    '.cknow-ai-border',
    "div[class^='pcContainer_']:has(div[class^='chatMain_'][class*='blogPage_'])",
    "div[class^='mobileContainer_']:has(div[class^='chatMain_'])",
];

function removeCknowBlogAiPanel() {
    CKNOW_BLOG_AI_SELECTORS.forEach(selector => {
        $(selector).remove();
    });
}

// 广告选择器配置 - 按功能分类
const AD_SELECTORS = {
    // 头部和导航栏
    header: [
        '.vip-caise',
        '#writeGuide',
        '.adsbygoogle',
        '.appControl',
        '.advert-bg',
        '.toolbar-advert',
        '.toolbar-notice-bubble',
        '#csdn-new-user-gift-bubble',
        '.toolbar-btns .msg-bubble',
        '.icon-fire',
    ],

    // 右侧栏广告
    sidebar: [
        '#addAdBox',
        '.recommend-top-adbox',
        '.indexSuperise',
        '#6527',
        '#recommendAdBox',
        '.programmer1Box',
        '.programmer2Box',
        '.programmer3Box',
        '.programmer4Box',
        '.blog-expert-recommend-box',
        '.recommend-recommend-box',
        '.meau-gotop-box',
        '.to-reward',
        '.sidetool-writeguide-box',
        '.option-box[data-type="guide"],.option-box[data-type="cs"],.option-box[data-type="app"],.csdn-common-logo-advert',
        '.sidecolumn-deepseek',
        '.option-box.sidecolumn.sidecolumn-deepseek',
        '.gitcode-qc-right-box.aside-box',
        '.csdn-toolbar-creative-mp',
        '#blogAiChat',
        '.runner-box.box3.ins-code-runner-btn',
    ],

    // 文章内容区广告
    article: [
        '.blog_tip_box',
        '.mediav_ad',
        '.recommend-ad-box',
        '.box-shadow',
        '.type_hot_word',
        '.fourth_column',
        '#asideFooter',
        '#ad-div',
        '#479', '#480',
        'div#dmp_ad_58',
        '.postTime',
        '.reward-user-box',
        '.t0',
        '.shareSuggest',
        '.template-box',
        '.comment-sofa-flag',
        '.triplet-prompt',
        '.recommend-tit-mod',
        '.tool-active-list',
        '#treeSkill',
        '#recommendNps',
        ...CKNOW_BLOG_AI_SELECTORS,
    ],

    // 底部广告
    footer: [
        '.blog-footer-bottom',
        '.bottom-pub-footer',
        '#post_feed_wrap',
        '.bbs_feed_ad_box',
    ],

    // 弹窗和浮层
    modal: [
        '#csdn-redpack',
        '.passport-login-tip-container',
        '.csdn-redpack-lottery-btn-box',
        '.csdn-highschool-window',
        '.leftPop',
        '.totast-box',
        '.fouce_close_btn',
        '#csdn-new-user-gift-bubble',
        '.csdn-new-user-gift-bubble',
        '.toolbar-btns .msg-bubble',
    ],

    // 主页专用
    homepage: [
        '.banner-ad-box',
        '#kp_box_211',
        '.slide-outer',
        '.persion_article',
        '.el-carousel__container',
        '#floor-ad_64',
        '.J_adv',
        '.feed-fix-box',
        '.feed_company',
    ],

    // 博客主页专用
    blogHome: [
        '.mb8',
        '#kp_box_503',
        '#kp_box_214',
    ],

    // 论坛BBS专用
    bbs: [
        '.post_recommend',
        '.personalized-recommend-box',
        '.ad_top',
        '.ad_1',
    ],

    // 下载页专用
    download: [
        '.fixed_dl',
        '.content_recom',
    ],

    // 登录页专用
    login: [
        '.main-tu',
    ],

    // Cloud页面专用
    cloud: [
        '#kp_box_118',
    ],
};

// 广告清理类
class AdCleaner {
    constructor() {
        this.selectors = [];
        this.cleanInterval = null;
        this.loopIntervals = [];
    }

    clear() {
        this.selectors = [];
    }

    add(selector) {
        if (selector && typeof selector === 'string') {
            this.selectors.push(selector);
        }
    }

    addCategory(category) {
        if (typeof category === 'string' && AD_SELECTORS[category]) {
            this.selectors.push(...AD_SELECTORS[category]);
        } else if (Array.isArray(category)) {
            this.selectors.push(...category);
        }
    }

    addCategories(categories) {
        categories.forEach(cat => this.addCategory(cat));
    }

    clean(times = 10, interval = 100) {
        if (this.selectors.length === 0) {
            return;
        }

        let count = 0;
        this.cleanInterval = setInterval(() => {
            count++;
            if (count >= times) {
                clearInterval(this.cleanInterval);
            }

            this.selectors.forEach(selector => {
                try {
                    $(selector).remove();
                } catch (e) {
                    // 忽略无效选择器错误
                }
            });
        }, interval);

        // 增加进度条
        if (window.progressor && typeof progressor.incProgress === 'function') {
            progressor.incProgress(10);
        }
    }

    startContinuousCleaning(type) {
        const interval = setInterval(() => {
            if (type === 1) {
                $('.J_adv').remove();
                $('.feed-fix-box').remove();
                if (currentURL === 'https://www.csdn.net/') {
                    $('iframe').remove();
                }
                $('li.clearfix').each(function (_index, ele) {
                    var banned = /csdn<\/a>/;
                    var aMark = $(ele).find('.name').html();
                    if (banned.test(aMark)) {
                        $(ele).remove();
                    }
                });
                $('li').each(function () {
                    let self = $(this);
                    let dataType = self.attr('data-type');
                    if (dataType === 'ad') {
                        self.remove();
                    }
                });
                $("li > div > div > h2 > a[href*='https://edu.csdn.net']").parent().parent().parent().parent().remove();
                $("li > div > div > h2 > a[href*='https://marketing.csdn.net']").parent().parent().parent().parent().remove();
                $('.toolbar-advert').remove();
            } else if (type === 2) {
                $('div.comment-list-box').css('max-height', 'none');
                $('.leftPop').remove();
                $('.toolbar-advert').remove();
                removeCknowBlogAiPanel();
            } else if (type === 3) {
                if ($($('.passport-login-container')[0]).length === 1 && !window.deletedLogin) {
                    let passInterval = setInterval(function () {
                        $('.passport-login-container').hide();
                    }, 10);
                    setTimeout(function () {
                        clearInterval(passInterval);
                        setTimeout(function () {
                            $('#passportbox').find('img').click();
                        }, 500);
                    }, 15000);
                    window.deletedLogin = true;
                }
                $('#csdn-redpack').remove();
                $('#csdn-new-user-gift-bubble').remove();
                $('.toolbar-btns .msg-bubble').remove();
            }
        }, 500);

        this.loopIntervals.push(interval);
    }

    stopContinuousCleaning() {
        this.loopIntervals.forEach(interval => clearInterval(interval));
        this.loopIntervals = [];
    }
}

const adCleaner = new AdCleaner();
