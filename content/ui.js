// ============================================
// CSDNGreener - UI 组件
// 顶栏齿轮按钮、进度条、提示气泡
// ============================================

'use strict';

// 齿轮设置图标（功能性 UI，保留）
const settings_svg = '<svg t="1629433360462" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2870" width="200" height="200"><path d="M1006.438 17.548c-0.032 0-430.43-112.966-780.45 237.022-288.99 289.008-33.522 576.966-33.522 576.966s287.958 255.484 576.952-33.55C1119.436 448.012 1006.468 17.612 1006.438 17.548z" fill="#9ED36A" p-id="2871"></path><path d="M1006.438 17.548l-42.674-8.216c0.032 0.062 112.998 438.678-236.99 788.652-96.344 96.406-192.598 132.208-278.104 137.144 95.41 5.5 208-24.368 320.748-137.144C1119.436 448.012 1006.468 17.612 1006.438 17.548z" fill="#FFFFFF" opacity=".2" p-id="2872"></path><path d="M600.406 423.612c-8.308-8.34-21.836-8.34-30.148 0L6.4 987.426c-8.326 8.372-8.326 21.868 0 30.18 8.326 8.308 21.822 8.308 30.162 0L600.406 453.76c8.34-8.342 8.34-21.838 0-30.148z" fill="#8AC054" p-id="2873"></path></svg>';

// 守护图标（功能性 UI，保留）
const protect_svg = '<svg t="1629560538805" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3212" width="200" height="200"><path d="M800.3 205.1L534.8 116c-16-5.4-33.3-5.3-49.2 0.2l-264.5 92.3c-29.3 10-49 37.5-49.1 68.4l1.7 265.4c0.7 81 31.1 158.9 85.6 218.9 25 27.7 56.9 51.5 97.8 72.7l144 74.6c9 4.7 19.7 4.6 28.7-0.2L672.5 832c40.4-21.6 72.2-45.7 96.9-73.8 53.6-60.6 83-138.9 82.6-219.8l-1.7-265.6c-0.5-30.9-20.5-58.1-50-67.7z" fill="#07C160" p-id="3213"></path><path d="M474.1 652c-7.1 0-13.8-2.8-18.9-7.8l-151-151.1c-10.4-10.4-10.4-27.4 0-37.8s27.4-10.4 37.8 0l132.1 132.2 207.7-207.7c10.4-10.4 27.4-10.4 37.8 0 10.4 10.4 10.4 27.4 0 37.8L493 644.2c-5 5-11.8 7.8-18.9 7.8z" fill="#FFFFFF" p-id="3214"></path></svg>';

// ============================================
// 进度条（轻量，替代 NProgress）
// ============================================
const progressor = {
    el: null,

    ensureEl() {
        if (!this.el || !document.getElementById('greenerProgress')) {
            let el = document.getElementById('greenerProgress');
            if (!el) {
                el = document.createElement('div');
                el.id = 'greenerProgress';
                el.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:1031;background:#f44444;height:2px;width:0;transition:width 0.2s ease;';
                document.body.appendChild(el);
            }
            this.el = el;
        }
        return this.el;
    },

    init() {
        const el = this.ensureEl();
        el.style.width = '0%';
    },

    setProgress(p) {
        const el = this.ensureEl();
        el.style.width = p + '%';
    },

    incProgress(p) {
        const w = parseInt(this.ensureEl().style.width || '0', 10);
        const next = Math.min(w + p, 100);
        this.ensureEl().style.width = next + '%';
    },

    done() {
        const el = this.ensureEl();
        el.style.width = '100%';
        setTimeout(() => {
            el.style.transition = 'opacity 0.4s ease';
            el.style.opacity = '0';
            setTimeout(() => {
                if (el.parentNode) el.parentNode.removeChild(el);
                this.el = null;
            }, 400);
        }, 300);
    },
};

// ============================================
// jQuery showTips 插件（保留，本地 jQuery 支持）
// ============================================
(function (jQuery) {
    jQuery.fn.showTips = function (options, elem) {
        var config = {
            skin: 'trips',
            content: $(this).attr('tips') || '提示',
            type: 'html',
            alignTo: ['bottom', 'right'],
            isclose: true,
            trigger: 'hover',
            customid: '',
            spacing: 5,
            closeTxt: '×',
        };
        var opts = jQuery.extend(config, options);

        return this.each(function () {
            var that = jQuery(this), tipBox, tipId, selfH, selfW, conId, docW, spa = opts.spacing, skin = opts.skin;
            var Mathrandom = Math.floor(Math.random() * 9999999);
            var pmr = (opts.customid === '') ? Mathrandom : opts.customid.replace(/[#.]/, '');
            var pointer = opts.alignTo.length === 1 ? '' + opts.alignTo[0] + '' : '' + opts.alignTo[0] + '-' + opts.alignTo[1] + '';

            if (jQuery('#tip' + pmr).length === 1) { return false; }

            tipBox = jQuery('<div class="' + skin + ' ' + skin + '-' + pointer + '" id="tip' + pmr + '"><i></i><em></em><div class="' + skin + 'con" id="con' + pmr + '"></div></div>').appendTo(document.body);
            tipId = jQuery('#tip' + pmr);
            conId = jQuery('#con' + pmr);

            if (opts.type === 'html') {
                conId.html(opts.content);
            } else {
                conId.text(opts.content);
            }

            function showPosition(pointer, cell) {
                var selfH = that.outerHeight(true), selfW = that.outerWidth(true);
                var post = that.offset().top, posl = that.offset().left;
                var tipCell = (cell === '' || cell === undefined) ? tipId : cell;
                var tipH = tipCell.outerHeight(true), tipW = tipCell.outerWidth(true);
                var docW = jQuery(window).width();

                var topPos, leftPos;
                if (opts.alignTo[0] === 'bottom') {
                    topPos = post + selfH + spa;
                } else {
                    topPos = post - tipH - spa;
                }
                if (opts.alignTo[1] === 'right') {
                    leftPos = posl + selfW - tipW;
                } else if (opts.alignTo[1] === 'left') {
                    leftPos = posl;
                } else {
                    leftPos = posl + (selfW - tipW) / 2;
                }
                if (leftPos < 0) leftPos = 0;
                if (leftPos + tipW > docW) leftPos = docW - tipW - 5;
                tipId.css({ top: topPos, left: leftPos });
            }

            if (opts.trigger === 'show') {
                showPosition(pointer);
                tipBox.show();
                if (opts.isclose) {
                    jQuery('<span class="' + skin + 'close" id="close' + pmr + '">' + opts.closeTxt + '</span>').appendTo(tipId);
                    jQuery('#close' + pmr).on('click', function () { tipBox.remove(); });
                }
            } else if (opts.trigger === 'hover') {
                that.hover(
                    function () { showPosition(pointer); tipBox.show(); },
                    function () { tipBox.hide(); }
                );
            }
        });
    };
})(jQuery);

// ============================================
// 顶栏齿轮按钮
// ============================================
function injectSettingsButton() {
    if ($('#greenerSettings').length > 0) return;

    $('.toolbar-container-middle').prepend("<div id='greenerProgress' style='text-align:right'></div>");

    const htmlOf0 = '<div class="toolbar-btn csdn-toolbar-fl"><a id="greenerSettings" title="打开 CSDNGreener设置" href="javascript:void(0)">' + settings_svg + '</a></div>';
    $('.toolbar-btns').prepend(htmlOf0);

    $('#greenerSettings').on('click', function (e) {
        e.preventDefault();
        try {
            chrome.runtime.sendMessage({ type: 'openOptions' });
        } catch (err) {
            window.open(chrome.runtime.getURL('options/options.html'), '_blank');
        }
    });
}

// ============================================
// 提示气泡
// ============================================
function showWelcomeTip() {
    var config = {
        content: '欢迎使用 CSDNGreener，设置按钮在这里！',
        type: 'html',
        alignTo: ['bottom', 'right'],
        trigger: 'show',
        isclose: true,
    };
    $('#greenerSettings').showTips(config);
}

// 首次提示（仅一次，用 storage 记录）
async function maybeShowWelcomeTip() {
    const result = await chrome.storage.local.get('csdn_cleaner_tip_shown');
    if (!result.csdn_cleaner_tip_shown) {
        setTimeout(() => showWelcomeTip(), 1500);
        chrome.storage.local.set({ csdn_cleaner_tip_shown: true });
    }
}

// ============================================
// 文章页「显示推荐内容」快速开关
// ============================================
function injectRecommendToggle() {
    if ($('#recommendSwitch').length > 0) return;

    $('.blog-content-box').append("<br><div class='blog-content-box' id='recommendSwitch' style='text-align: right;'></div>");
    $('#recommendSwitch:last').append(
        '<input type="checkbox" id="toggle-button"> ' +
        '<label for="toggle-button" class="button-label">' +
        '<span class="circle"></span>' +
        '<span class="text on">&nbsp;</span>' +
        '<span class="text off">&nbsp;</span>' +
        '</label>' +
        '<p style="margin-top: 5px; font-size: 13px;">显示推荐内容</p>'
    );

    // 添加开关样式
    styleManager.inject('toggle-button', `
        #toggle-button { display: none; }
        .button-label {
            position: relative;
            display: inline-block;
            width: 82px;
            background-color: #ccc;
            border: 1px solid #ccc;
            border-radius: 30px;
            cursor: pointer;
        }
        .circle {
            position: absolute;
            top: 0; left: 0;
            width: 30px; height: 30px;
            border-radius: 50%;
            background-color: #fff;
        }
        .button-label .text {
            line-height: 30px;
            font-size: 18px;
            -webkit-user-select: none;
            user-select: none;
        }
        .on { color: #fff; display: none; text-indent: 10px; }
        .off { color: #fff; display: inline-block; text-indent: 53px; }
        .button-label .circle { left: 0; transition: all .3s; }
        #toggle-button:checked + label.button-label .circle { left: 50px; }
        #toggle-button:checked + label.button-label .on { display: inline-block; }
        #toggle-button:checked + label.button-label .off { display: none; }
        #toggle-button:checked + label.button-label { background-color: #78d690; }
    `);

    configManager.get('display.recommend').then(recommendValue => {
        if (!recommendValue) {
            $('.recommend-box').hide();
        }
        $('#toggle-button').prop('checked', !!recommendValue);
    });

    $('#toggle-button').on('change', function () {
        const isChecked = $(this).prop('checked');
        configManager.set('display.recommend', isChecked);
        if (isChecked) {
            $('.recommend-box').fadeIn(300);
        } else {
            $('.recommend-box').fadeOut(300);
        }
    });
}
