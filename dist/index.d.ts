import { AllowedComponentProps } from 'vue';
import { ComponentCustomProps } from 'vue';
import { ComponentOptionsMixin } from 'vue';
import { ComponentProvideOptions } from 'vue';
import { DateValue } from '@internationalized/date';
import { DefineComponent } from 'vue';
import { PublicProps } from 'vue';
import { Ref } from 'vue';
import { RendererElement } from 'vue';
import { RendererNode } from 'vue';
import { ShallowUnwrapRef } from 'vue';
import { VNode } from 'vue';
import { VNodeProps } from 'vue';

declare const __VLS_component: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
search: () => any;
reset: () => any;
}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{
onSearch?: (() => any) | undefined;
onReset?: (() => any) | undefined;
}>, {
label: string;
resettable: boolean;
submitLabel: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLFormElement>;

declare const __VLS_component_10: DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: boolean) => any;
close: () => any;
}, string, PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
"onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
onClose?: (() => any) | undefined;
}>, {
variant: AlertVariant;
role: "status" | "alert";
dismissible: boolean;
actionsPlacement: "end" | "bottom";
elevated: boolean;
closeTone: "accent" | "neutral";
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_11: DefineComponent<Props_8, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_8> & Readonly<{}>, {
size: Size | number;
overlap: number;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_12: DefineComponent<Props_9, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_9> & Readonly<{}>, {
variant: BadgeVariant;
size: BadgeSize;
shape: "rounded" | "pill";
iconOnly: boolean;
dot: boolean;
colorHex: string;
bgAlpha: number;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLSpanElement>;

declare const __VLS_component_13: DefineComponent<Props_10, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_10> & Readonly<{}>, {
ariaLabel: string;
wrap: boolean;
gap: number | string;
direction: "row" | "column";
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_14: DefineComponent<Props_13, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: boolean) => any;
change: (value: boolean) => any;
}, string, PublicProps, Readonly<Props_13> & Readonly<{
"onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
onChange?: ((value: boolean) => any) | undefined;
}>, {
disabled: boolean;
label: string;
id: string;
labelHidden: boolean;
indeterminate: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
inputRef: HTMLInputElement;
}, HTMLLabelElement>;

declare const __VLS_component_15: DefineComponent<Props_14, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: RadioValue) => any;
change: (value: RadioValue) => any;
}, string, PublicProps, Readonly<Props_14> & Readonly<{
"onUpdate:modelValue"?: ((value: RadioValue) => any) | undefined;
onChange?: ((value: RadioValue) => any) | undefined;
}>, {
disabled: boolean;
label: string;
id: string;
labelHidden: boolean;
name: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLLabelElement>;

declare const __VLS_component_16: DefineComponent<Props_15, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: number) => any;
change: (value: number) => any;
}, string, PublicProps, Readonly<Props_15> & Readonly<{
"onUpdate:modelValue"?: ((value: number) => any) | undefined;
onChange?: ((value: number) => any) | undefined;
}>, {
size: RateSize;
disabled: boolean;
label: string;
modelValue: number;
readonly: boolean;
max: number;
allowHalf: boolean;
allowClear: boolean;
showValue: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
control: HTMLDivElement;
}, HTMLDivElement>;

declare const __VLS_component_17: DefineComponent<Props_17, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_17> & Readonly<{}>, {
content: string;
contentClass: string;
fontSize: string;
side: "top" | "right" | "bottom" | "left";
sideOffset: number;
align: "start" | "center" | "end";
delayDuration: number;
showArrow: boolean;
arrowWidth: number;
arrowHeight: number;
defaultOpen: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_18: DefineComponent<Props_19, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
select: (value: string) => any;
"update:open": (value: boolean) => any;
}, string, PublicProps, Readonly<Props_19> & Readonly<{
onSelect?: ((value: string) => any) | undefined;
"onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
title: string;
open: boolean;
contentClass: string;
side: "top" | "bottom" | "left" | "right";
sideOffset: number;
align: "start" | "center" | "end";
collisionPadding: number;
triggerLabel: string;
triggerVariant: "text" | "icon";
triggerSize: "sm" | "md";
openOnHover: boolean;
hoverCloseDelay: number;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_19: DefineComponent<Props_21, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: DateValue | undefined) => any;
}, string, PublicProps, Readonly<Props_21> & Readonly<{
"onUpdate:modelValue"?: ((value: DateValue | undefined) => any) | undefined;
}>, {
size: "xs" | "sm" | "md" | "lg";
type: "date" | "datetime" | "month";
disabled: boolean;
modelValue: DateValue;
clearable: boolean;
triggerLabel: string;
locale: string;
minValue: DateValue;
maxValue: DateValue;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
monthCellRefs: HTMLButtonElement[];
}, HTMLDivElement>;

declare const __VLS_component_2: DefineComponent<__VLS_Props_2, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_2> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_20: DefineComponent<Props_22, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: string | string[] | undefined) => any;
change: (value: string | string[] | undefined) => any;
}, string, PublicProps, Readonly<Props_22> & Readonly<{
"onUpdate:modelValue"?: ((value: string | string[] | undefined) => any) | undefined;
onChange?: ((value: string | string[] | undefined) => any) | undefined;
}>, {
variant: "divider" | "card";
size: "sm" | "md" | "lg";
type: "single" | "multiple";
disabled: boolean;
modelValue: string | string[];
items: AccordionItemDef[];
defaultValue: string | string[];
collapsible: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_21: DefineComponent<Props_23, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:open": (value: boolean) => any;
}, string, PublicProps, Readonly<Props_23> & Readonly<{
"onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
title: string;
width: string;
overlay: boolean;
position: "right" | "left";
open: boolean;
showFullscreen: boolean;
closeOnOverlayClick: boolean;
closeOnEscape: boolean;
maxWidth: string;
resizable: boolean;
minWidth: string;
showResize: boolean;
confirmBeforeClose: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
drawerRef: HTMLElement;
}, any>;

declare const __VLS_component_22: DefineComponent<Props_26, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_26> & Readonly<{}>, {
variant: ProgressVariant;
size: ProgressSize;
label: string;
max: number;
showValue: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_3: DefineComponent<__VLS_Props_3, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_3> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_4: DefineComponent<Props, {
focus: () => void | undefined;
blur: () => void | undefined;
el: Ref<HTMLButtonElement | HTMLAnchorElement | null, HTMLButtonElement | HTMLAnchorElement | null>;
}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
click: (event: MouseEvent) => any;
}, string, PublicProps, Readonly<Props> & Readonly<{
onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
variant: "primary" | "primary-line" | "secondary" | "outline" | "ghost" | "danger" | "danger-line" | "dark" | "solid-muted" | "line-secondary";
size: Size;
shape: Shape;
as: "button" | "a";
type: "button" | "submit";
disabled: boolean;
loading: boolean;
fullWidth: boolean;
iconOnly: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
rootEl: unknown;
}, any>;

declare const __VLS_component_5: DefineComponent<__VLS_Props_5, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (ids: string[]) => any;
change: (ids: string[], direction: "add" | "remove", movedIds: string[]) => any;
}, string, PublicProps, Readonly<__VLS_Props_5> & Readonly<{
"onUpdate:modelValue"?: ((ids: string[]) => any) | undefined;
onChange?: ((ids: string[], direction: "add" | "remove", movedIds: string[]) => any) | undefined;
}>, {
disabled: boolean;
sourceTitle: string;
targetTitle: string;
searchable: boolean;
showAllControls: boolean;
listHeight: number;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare const __VLS_component_6: DefineComponent<Props_2, {
focus: () => void | undefined;
blur: () => void | undefined;
el: Ref<HTMLInputElement | undefined, HTMLInputElement | undefined>;
}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
search: (value: string | number) => any;
"update:modelValue": (value: string | number) => any;
enter: (value: string | number) => any;
clear: () => any;
}, string, PublicProps, Readonly<Props_2> & Readonly<{
onSearch?: ((value: string | number) => any) | undefined;
"onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
onEnter?: ((value: string | number) => any) | undefined;
onClear?: (() => any) | undefined;
}>, {
size: InputSize;
shape: "rounded" | "pill";
type: "text" | "search" | "password" | "email" | "tel" | "url";
disabled: boolean;
label: string;
desc: string;
placeholder: string;
id: string;
error: boolean;
required: boolean;
modelValue: string | number;
labelHidden: boolean;
errorMessage: string;
readonly: boolean;
autocomplete: string;
name: string;
maxLength: number;
min: string | number;
max: string | number;
step: string | number;
numberOnly: boolean;
allowDecimal: boolean;
allowNegative: boolean;
decimals: number;
useComma: boolean;
clearable: boolean;
showPasswordToggle: boolean;
searchAriaLabel: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
inputRef: HTMLInputElement;
}, any>;

declare const __VLS_component_7: DefineComponent<Props_5, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:open": (value: boolean) => any;
close: () => any;
}, string, PublicProps, Readonly<Props_5> & Readonly<{
"onUpdate:open"?: ((value: boolean) => any) | undefined;
onClose?: (() => any) | undefined;
}>, {
size: "sm" | "md" | "lg" | "xl";
title: string;
open: boolean;
description: string;
showClose: boolean;
showOverlay: boolean;
showFullscreen: boolean;
defaultFullscreen: boolean;
closeOnOverlayClick: boolean;
closeOnEscape: boolean;
customClass: string;
maxWidth: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_8: DefineComponent<Props_6, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_6> & Readonly<{}>, {
title: string;
icon: string;
description: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

declare const __VLS_component_9: DefineComponent<__VLS_Props_7, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_7> & Readonly<{}>, {
size: "md" | "sm";
layout: "stacked" | "inline";
heading: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

declare type __VLS_PrettifyLocal<T> = {
    [K in keyof T]: T[K];
} & {};

declare type __VLS_Props = {
    label?: string;
    loading?: boolean;
    resettable?: boolean;
    submitLabel?: string;
};

declare type __VLS_Props_10 = {
    /** Lucide 아이콘 이름 (kebab-case) */
    name: string;
    /** 토큰('xs'|'sm'|'md'|'lg') 또는 숫자(px) */
    size?: string | number;
    /** 색상 프리셋 */
    color?: IconColor;
    /** Lucide 선 두께 (1~3) */
    strokeWidth?: number;
};

declare type __VLS_Props_11 = {
    modelValue?: DateRange;
    /** 기본: 시작일/종료일 독립 달력. range는 기존 두 달 달력 */
    mode?: 'separate' | 'range';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    disabled?: boolean;
    clearable?: boolean;
    locale?: string;
    minValue?: DateValue;
    maxValue?: DateValue;
    /** 팝오버 상단에 표시할 빠른 선택 프리셋 */
    presets?: DateRangePreset[];
};

declare type __VLS_Props_12 = {
    files: FileItem[];
    getUrl: (path: string) => string;
    deletable?: boolean;
    layout?: 'list' | 'grid';
};

declare type __VLS_Props_13 = {
    loading?: boolean;
    accept?: string;
    label?: string;
    disabled?: boolean;
    variant?: 'button' | 'dropzone' | 'horizontal';
    /** Opt in to per-file upload events; rejected files do not block valid siblings. */
    multiple?: boolean;
    /** Horizontal heading; label remains the picker button text. */
    title?: string;
    /** 파일당 최대 bytes. 생략하면 제한 없음 */
    maxSize?: number;
    /** 드래그 영역 보조 문구 */
    hint?: string;
    /** 서버 업로드 실패 등 외부 오류 메시지 */
    error?: string;
};

declare type __VLS_Props_2 = {
    title: string;
    total?: number;
    selected?: number;
};

declare type __VLS_Props_3 = {
    id?: string;
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
};

declare type __VLS_Props_4 = {
    lines?: number;
    width?: string;
    height?: string;
    shape?: 'text' | 'block' | 'circle';
    label?: string;
};

declare type __VLS_Props_5 = {
    items: TransferItem[];
    modelValue: string[];
    sourceTitle?: string;
    targetTitle?: string;
    searchable?: boolean;
    showAllControls?: boolean;
    disabled?: boolean;
    listHeight?: number;
    /** 왼쪽 후보 목록만 필터링. 오른쪽 선택 목록은 전체 items에서 유지합니다. */
    sourceFilter?: (item: TransferItem) => boolean;
};

declare type __VLS_Props_6 = {
    items: TreeMenuItem[];
    modelValue?: string;
    title?: string;
    searchable?: boolean;
    /** basic: 헤더 강조 / minimal: 간결한 메뉴 / hierarchy: 아이콘과 곡선 연결선 */
    variant?: TreeMenuVariant;
    defaultExpandedIds?: string[];
};

declare type __VLS_Props_7 = {
    title: string;
    description?: string;
    count?: number | string;
    size?: 'md' | 'sm';
    layout?: 'stacked' | 'inline';
    /** 문서의 제목 계층에 맞춰 지정 */
    heading?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};

declare type __VLS_Props_8 = {
    title?: string;
    description?: string;
    variant?: AlertVariant;
    dismissible?: boolean;
    /** 긴급 알림만 alert 사용. 기본은 일반 안내 status */
    role?: 'status' | 'alert';
    /**
     * 액션 버튼 위치
     * - end(기본): 오른쪽 끝, 첫 줄(제목 줄)과 가운데 맞춤
     * - bottom: 글자 아래, 글자 시작선에 맞춤 — 본문이 길거나 버튼이 여러 개일 때
     * 알럿 폭이 480px 이하로 좁으면 end 여도 자동으로 아래로 내려간다.
     */
    actionsPlacement?: 'end' | 'bottom';
    /** 화면 위에 떠 있는 알럿(상단 고정 배너 등)용 그림자 */
    elevated?: boolean;
    /**
     * 닫기(X) 버튼 색
     * - accent(기본): 알럿 색(info 파랑·error 빨강…)
     * - neutral: 검회색 — 경고·안내 알럿에서 상태 색을 덜어내고 차분하게 닫기만 제공할 때
     */
    closeTone?: 'accent' | 'neutral';
};

declare type __VLS_Props_9 = {
    tone?: CloseButtonTone;
    /** sm 24px(아이콘 16) · md 28px(아이콘 18) */
    size?: CloseButtonSize;
    ariaLabel?: string;
    disabled?: boolean;
};

declare type __VLS_PublicProps = {
    modelValue?: boolean;
} & __VLS_Props_8;

declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLFormElement;
};

declare function __VLS_template_10(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
        actions?(_: {}): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_11(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_12(): {
    attrs: Partial<{}>;
    slots: {
        'icon-left'?(_: {}): any;
        default?(_: {}): any;
        'icon-right'?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLSpanElement;
};

declare function __VLS_template_13(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_14(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {
        inputRef: HTMLInputElement;
    };
    rootEl: HTMLLabelElement;
};

declare function __VLS_template_15(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLLabelElement;
};

declare function __VLS_template_16(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {
        control: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};

declare function __VLS_template_17(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
        content?(_: {}): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_18(): {
    attrs: Partial<{}>;
    slots: {
        trigger?(_: {}): any;
        trigger?(_: {}): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_19(): {
    attrs: Partial<{}>;
    slots: {
        header?(_: {
            close: typeof closeCalendar;
        }): any;
        footer?(_: {
            close: typeof closeCalendar;
            clear: typeof onClear;
        }): any;
    };
    refs: {
        monthCellRefs: HTMLButtonElement[];
    };
    rootEl: HTMLDivElement;
};

declare function __VLS_template_2(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            selected: number;
        }): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_20(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
        default?(_: {}): any;
        header?(_: {
            item: AccordionItemDef;
        }): any;
        header?(_: {
            item: AccordionItemDef;
        }): any;
        content?(_: {
            item: AccordionItemDef;
        }): any;
        content?(_: {
            item: AccordionItemDef;
        }): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_21(): {
    attrs: Partial<{}>;
    slots: {
        header?(_: {}): any;
        default?(_: {}): any;
        footer?(_: {}): any;
    };
    refs: {
        drawerRef: HTMLElement;
    };
    rootEl: any;
};

declare function __VLS_template_22(): {
    attrs: Partial<{}>;
    slots: {
        label?(_: {}): any;
        default?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_3(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {
            field: {
                id: string;
                required: boolean | undefined;
                'aria-invalid': string | undefined;
                'aria-describedby': string | undefined;
            };
        }): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_4(): {
    attrs: Partial<{}>;
    slots: {
        'icon-left'?(_: {}): any;
        default?(_: {}): any;
        'icon-right'?(_: {}): any;
    };
    refs: {
        rootEl: unknown;
    };
    rootEl: any;
};

declare function __VLS_template_5(): {
    attrs: Partial<{}>;
    slots: {
        item?(_: {
            item: TransferItem;
            side: "target" | "source";
        }): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare function __VLS_template_6(): {
    attrs: Partial<{}>;
    slots: {
        label?(_: {}): any;
        'icon-left'?(_: {}): any;
        'icon-right'?(_: {}): any;
    };
    refs: {
        inputRef: HTMLInputElement;
    };
    rootEl: any;
};

declare function __VLS_template_7(): {
    attrs: Partial<{}>;
    slots: {
        header?(_: {}): any;
        default?(_: {}): any;
        footer?(_: {}): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_8(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {};
    rootEl: any;
};

declare function __VLS_template_9(): {
    attrs: Partial<{}>;
    slots: {
        badge?(_: {}): any;
        description?(_: {}): any;
        meta?(_: {}): any;
        actions?(_: {}): any;
    };
    refs: {};
    rootEl: HTMLDivElement;
};

declare type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;

declare type __VLS_TemplateResult_10 = ReturnType<typeof __VLS_template_10>;

declare type __VLS_TemplateResult_11 = ReturnType<typeof __VLS_template_11>;

declare type __VLS_TemplateResult_12 = ReturnType<typeof __VLS_template_12>;

declare type __VLS_TemplateResult_13 = ReturnType<typeof __VLS_template_13>;

declare type __VLS_TemplateResult_14 = ReturnType<typeof __VLS_template_14>;

declare type __VLS_TemplateResult_15 = ReturnType<typeof __VLS_template_15>;

declare type __VLS_TemplateResult_16 = ReturnType<typeof __VLS_template_16>;

declare type __VLS_TemplateResult_17 = ReturnType<typeof __VLS_template_17>;

declare type __VLS_TemplateResult_18 = ReturnType<typeof __VLS_template_18>;

declare type __VLS_TemplateResult_19 = ReturnType<typeof __VLS_template_19>;

declare type __VLS_TemplateResult_2 = ReturnType<typeof __VLS_template_2>;

declare type __VLS_TemplateResult_20 = ReturnType<typeof __VLS_template_20>;

declare type __VLS_TemplateResult_21 = ReturnType<typeof __VLS_template_21>;

declare type __VLS_TemplateResult_22 = ReturnType<typeof __VLS_template_22>;

declare type __VLS_TemplateResult_3 = ReturnType<typeof __VLS_template_3>;

declare type __VLS_TemplateResult_4 = ReturnType<typeof __VLS_template_4>;

declare type __VLS_TemplateResult_5 = ReturnType<typeof __VLS_template_5>;

declare type __VLS_TemplateResult_6 = ReturnType<typeof __VLS_template_6>;

declare type __VLS_TemplateResult_7 = ReturnType<typeof __VLS_template_7>;

declare type __VLS_TemplateResult_8 = ReturnType<typeof __VLS_template_8>;

declare type __VLS_TemplateResult_9 = ReturnType<typeof __VLS_template_9>;

declare type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_10<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_11<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_12<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_13<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_14<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_15<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_16<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_17<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_18<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_19<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_2<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_20<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_21<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_22<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_23<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_3<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_4<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_5<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_6<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_7<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_8<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare type __VLS_WithTemplateSlots_9<T, S> = T & {
    new (): {
        $slots: S;
    };
};

export declare interface AccordionItemDef {
    /** 고유 식별자 — v-model 값과 매칭 */
    value: string;
    /** 헤더에 표시할 제목 */
    title: string;
    /** 펼쳤을 때 보일 내용 (텍스트). 더 복잡한 콘텐츠는 #content 슬롯 사용 */
    content?: string;
    /** 비활성 — 클릭/키보드 차단 */
    disabled?: boolean;
}

export declare type AlertVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral';

export declare type AvatarShape = 'circle' | 'square';

export declare type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

export declare type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

/** 막대 위치 — 단일/여러 날 일정의 시작·중간·끝 */
export declare type CalendarEventSpan = 'single' | 'start' | 'middle' | 'end';

/** 캘린더 일정(정규화 모델). end 없으면 단일일, 있으면 여러 날 막대로 표시 */
export declare interface CalendarMonthEvent {
    /** 고유 id — 여러 소스를 합칠 땐 'todo-5'처럼 충돌 없는 값 권장 */
    id: string | number;
    /** 시작일 'YYYY-MM-DD' */
    start: string;
    /** 종료일 'YYYY-MM-DD' (없거나 start보다 빠르면 단일일 취급) */
    end?: string | null;
    /** 막대 라벨 */
    title: string;
    /** 막대 색 (기본 var(--color-primary)) */
    color?: string;
    /** 하루종일 여부 (표시는 consumer 자유, meta로 전달) */
    allDay?: boolean;
    /** 도메인 데이터 passthrough — #event 슬롯에서 활용 */
    meta?: unknown;
}

export declare type ChartType = 'bar' | 'line' | 'pie' | 'mixed' | 'radar';

export declare type CloseButtonSize = 'sm' | 'md';

/**
 * 공통 닫기(X) 아이콘 버튼 — 알럿·배너·패널 등 닫을 수 있는 영역의 오른쪽 위에 둔다.
 * - tone neutral(기본): 검회색 X. 어떤 배경색(경고 노랑·안내 파랑 등) 위에서도 튀지 않고 잘 보인다.
 * - tone inherit: 부모 글자색(currentColor)을 따른다. 오류 알럿의 빨간 X처럼 상태 색을 강조할 때.
 */
export declare type CloseButtonTone = 'neutral' | 'inherit';

declare function closeCalendar(): void;

/** 토스트 수동 닫기 */
export declare function closeToast(id: number): void;

/** openConfirm 호출 옵션 */
export declare interface ConfirmOptions {
    /** 모달 제목 (기본: '확인') */
    title?: string;
    /** 확인 메시지 */
    message: string;
    /** 확인 버튼 텍스트 (기본: '확인') */
    confirmText?: string;
    /** 취소 버튼 텍스트 (기본: '취소') */
    cancelText?: string;
    /** 확인 버튼 variant (기본: 'primary') */
    variant?: 'primary' | 'danger';
}

/** 시작일/종료일 쌍 — radix-vue DateRange와 동일 형태 */
export declare interface DateRange {
    start: DateValue | undefined;
    end: DateValue | undefined;
}

/** 빠른 선택 프리셋 — 날짜 계산은 사용하는 쪽에서 (오늘/이번주/이번달 등) */
declare interface DateRangePreset {
    label: string;
    start: DateValue;
    end: DateValue;
}

export declare interface DropdownMenuItemDef {
    /** 메뉴 항목 레이블 */
    label: string;
    /** Lucide 이름 (예: 'pencil'). 기존 'icon-edit' 클래스도 지원 */
    icon?: string;
    /** 고유 식별자 (필수) — @select 이벤트로 부모에 전달 */
    value: string;
    /** 위험 액션 시맨틱 (삭제 등) — 빨강 텍스트 */
    color?: 'default' | 'danger';
    /** 항목 비활성 */
    disabled?: boolean;
    /** 항목 위에 구분선 표시 */
    separator?: boolean;
    /** 우측 안내 문구 (예: 권한 없음) */
    description?: string;
    /** 단축키 표시 전용. 실제 키 바인딩은 사용하는 화면에서 처리 */
    shortcut?: string;
}

export declare interface FileItem {
    id: number;
    filename: string;
    path: string;
    mimetype: string;
    /** 파일 크기 (bytes). 생략하면 형식만 표시 */
    size?: number;
}

export declare type IconColor = 'primary' | 'danger' | 'white' | 'black' | 'muted';

/** 폼 입력(UiInput 등) — sm(30) / md(32) / lg(34) / xlg(36) / auth(44). xs·xxs 제외 */
export declare const INPUT_SIZES: readonly ["sm", "md", "lg", "xlg", "auth"];

export declare type InputSize = (typeof INPUT_SIZES)[number];

export declare interface MultiSelectOption {
    label: string;
    value: string | number;
}

declare function onClear(): void;

/**
 * 확인/취소 다이얼로그 표시. Promise<boolean> 반환.
 *
 * @example
 * const confirmed = await openConfirm({
 *   title: '삭제',
 *   variant: 'danger',
 *   confirmText: '삭제',
 *   message: '삭제하시겠습니까?',
 * })
 * if (!confirmed) return
 *
 * @example
 * const ok = await openConfirm({
 *   title: '저장',
 *   message: '변경사항을 저장하시겠습니까?',
 *   variant: 'primary',
 *   confirmText: '저장',
 * })
 */
export declare function openConfirm(options: ConfirmOptions): Promise<boolean>;

/**
 * 화면에 Toast 표시 (placement별 stack).
 *
 * @example
 * openToast('저장되었습니다.')
 * openToast({ message: '저장 완료', type: 'success' })
 * openToast({ message: '에러', type: 'error', placement: 'bottom-right' })
 * openToast({ message: '오래 유지', duration: 0 })  // 수동 close만
 */
export declare function openToast(options: ToastOptions | string): number;

export declare type ProgressSize = 'sm' | 'md' | 'lg';

export declare type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger';

declare interface Props {
    /**
     * 시멘틱 variant — primary(강조) / primary-line(파란 테두리) / secondary(보조) / ghost(트리거) / danger(파괴) / danger-line(빨간 테두리·인라인 삭제)
     */
    variant?: 'primary' | 'primary-line' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-line' | 'dark' | 'solid-muted' | 'line-secondary';
    /**
     * 사이즈 — xxs(24) / xs(26) / sm(30) / md(32·기본) / lg(34) / xlg(36)
     */
    size?: Size;
    /**
     * 아이콘 사이즈 — 미지정 시 size 따라감. 명시 시 override.
     */
    iconSize?: Size;
    /**
     * 모서리 모양 — rounded(기본 6px) / pill(완전 라운드) / circle(iconOnly FAB)
     */
    shape?: Shape;
    /**
     * 렌더링 태그 — button(기본) / a(링크)
     */
    as?: 'button' | 'a';
    /**
     * button 태그일 때만 적용. form 안 의도치 않은 submit 방지로 기본 'button'.
     */
    type?: 'button' | 'submit';
    /**
     * as='a'일 때 링크 경로
     */
    href?: string;
    /**
     * as='a'일 때 link target. '_blank'이면 rel="noopener noreferrer" 자동 부여.
     */
    target?: '_blank' | '_self' | '_parent' | '_top';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    iconOnly?: boolean;
    /**
     * 접근성 라벨 — iconOnly=true일 때 필수
     */
    ariaLabel?: string;
}

declare interface Props_10 {
    /** badge 사이 간격 — number는 px, string은 그대로 (예: '8px', '0.5rem'). 기본 8 */
    gap?: number | string;
    /** 배치 방향. 기본 'row' */
    direction?: 'row' | 'column';
    /** 한 줄을 넘으면 다음 줄로 wrap. 기본 true */
    wrap?: boolean;
    /** 그룹 라벨 (스크린리더용). 예: '상태', '카테고리' */
    ariaLabel?: string;
}

declare interface Props_11 {
    /** 로딩 텍스트. 빈 문자열이면 텍스트 미렌더 + aria-label='로딩 중'로 SR 안내 */
    text?: string;
    /** 오버레이(dim) 모드 — viewport 전체 fixed + 반투명 dim */
    overlay?: boolean;
    /** 스피너 모양 — ring: 원형 테두리(기본) / bars: 막대 12개 */
    variant?: 'ring' | 'bars';
    /** 스피너 크기 — md(기본) / lg. ring 32→48px, bars 48→72px */
    size?: 'md' | 'lg';
}

declare interface Props_12 {
    modelValue: boolean;
    /** 비활성 — 클릭/키보드 토글 차단 */
    disabled?: boolean;
    /** 라벨 텍스트 (label htmlFor → button id 자동 매칭) */
    label?: string;
    /** 라벨을 시각적으로만 숨김 (SR에는 노출) */
    labelHidden?: boolean;
    /** id 명시 — 미지정 시 useId() 자동 생성 (SSR 안전) */
    id?: string;
}

declare interface Props_13 {
    modelValue: boolean;
    /** 라벨 텍스트. slot도 가능. */
    label?: string;
    /** 시각만 숨김(SR에는 노출) */
    labelHidden?: boolean;
    /** 비활성 — 클릭 차단 */
    disabled?: boolean;
    /**
     * 부분 체크(mixed) 상태. modelValue=false일 때만 시각적으로 dash 표시.
     * 주로 트리/리스트의 부분 선택 헤더 체크박스에 사용 (예: UiTable 전체 선택 컬럼).
     */
    indeterminate?: boolean;
    /** id 명시 — 미지정 시 useId() 자동 생성 (SSR 안전) */
    id?: string;
}

declare interface Props_14 {
    /** 그룹 공유 v-model 값. 이 라디오의 value와 일치하면 checked */
    modelValue: RadioValue;
    /** 이 라디오 고유 값 — 선택 시 modelValue에 이 값이 emit됨 */
    value: RadioValue;
    /** 같은 그룹 라디오는 동일 name 공유 (브라우저 native toggle). 미지정 시 자동 생성 */
    name?: string;
    /** 라벨 텍스트 (slot도 가능, slot 우선) */
    label?: string;
    /** 시각만 숨김(SR 노출) */
    labelHidden?: boolean;
    /** 비활성 */
    disabled?: boolean;
    /** input id 명시. 미지정 시 useId() 자동 (SSR 안전) */
    id?: string;
}

declare interface Props_15 {
    name?: string;
    modelValue?: number;
    max?: number;
    disabled?: boolean;
    readonly?: boolean;
    allowHalf?: boolean;
    allowClear?: boolean;
    size?: RateSize;
    label?: string;
    showValue?: boolean;
}

declare interface Props_16 {
    modelValue?: string;
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    /** 초기 표시 rows. autoResize=true면 입력 따라 자동 확장 (기본 1 → autoResize로 콘텐츠 맞춤) */
    rows?: number;
    /** 입력에 따라 scrollHeight로 자동 높이 조절. 기본 true. resizable=true면 CSS 드래그와 충돌 방지로 미적용 */
    autoResize?: boolean;
    maxLength?: number;
    /** autoResize 한계 — N줄 초과 시 scroll. 기본 10 */
    maxRows?: number;
    /** 모서리 드래그로 높이 조절 (CSS resize: vertical). 기본 true. false면 resize 막음 */
    resizable?: boolean;
    radius?: 'sm' | 'base' | 'lg';
    /** 테두리 표시 (기본 false — 외부에서 wrap 스타일 입히는 경우 대비) */
    border?: boolean;
    size?: 'sm' | 'md' | 'lg';
    /** 브라우저 맞춤법 밑줄. 기본 true */
    spellcheck?: boolean;
    label?: string;
    labelHidden?: boolean;
    /** 필수 표시 — 라벨에 * 표기 + HTML required */
    required?: boolean;
    /** 에러 상태. errorMessage가 있으면 자동 true */
    error?: boolean;
    errorMessage?: string;
    desc?: string;
    /** id 명시 — 미지정 시 useId() 자동 (SSR 안전) */
    id?: string;
    /** maxLength 지정 시 우하단 'n / max' 카운터 표시. 기본 false */
    showCounter?: boolean;
    /** 우상단 전체보기 버튼 표시. 기본 true */
    expandable?: boolean;
    /** 전체보기 버튼을 눌렀을 때 여는 방식. 'modal'(기본) = lg 모달 → 헤더 버튼으로 전체화면, 'fullscreen' = 처음부터 전체화면(헤더 버튼으로 축소 가능) */
    expandMode?: 'modal' | 'fullscreen';
}

declare interface Props_17 {
    /** 툴팁 본문 텍스트. content 슬롯 지정 시 무시 */
    content?: string;
    /** radix portal 콘텐츠 박스 추가 클래스 (페이지별 스타일 오버라이드) */
    contentClass?: string;
    /** 본문 글자 크기 (예: '11px'). 비우면 SCSS 기본($font-size-xs) */
    fontSize?: string;
    side?: 'top' | 'right' | 'bottom' | 'left';
    sideOffset?: number;
    align?: 'start' | 'center' | 'end';
    /** hover 후 표시 지연 (ms). 기본 200 */
    delayDuration?: number;
    /** 화살표 표시 (기본 true) */
    showArrow?: boolean;
    /** 화살표 너비 (기본 14). CSS transform 으로 키우면 radix 의 방향 회전이 덮여 뒤집힌다 */
    arrowWidth?: number;
    /** 화살표 높이 (기본 7) */
    arrowHeight?: number;
    /** 처음부터 열린 상태로 — 문서/시각 회귀 테스트용 */
    defaultOpen?: boolean;
}

declare interface Props_18 {
    /** 현재 페이지 (1-indexed). v-model */
    modelValue: number;
    /** 전체 항목 수 */
    totalCount: number;
    /** 페이지당 항목 수. 기본 10 */
    pageSize?: number;
    /** 총 N{label} — 예: '개', '건', '명' */
    totalLabel?: string;
    /** 이전/다음 버튼 라벨 */
    prevLabel?: string;
    nextLabel?: string;
    /** 좌측 '총 N개' 표시. 기본 true */
    showTotal?: boolean;
    /** 우측 'n-m / total' 표시. 기본 true */
    showRange?: boolean;
    /** 양 끝 처음/마지막 페이지 «/» 버튼 표시. 페이지 많은 케이스 권장. 기본 false */
    showFirstLast?: boolean;
    /** 가로 정렬. between(기본): 총개수·컨트롤·range를 양끝 분배 / left·center·right: 전체를 해당 위치로 */
    align?: 'left' | 'center' | 'right' | 'between';
}

declare interface Props_19 {
    items: DropdownMenuItemDef[];
    /** 기본 버튼 형태. trigger 슬롯이 있으면 슬롯을 사용 */
    triggerVariant?: 'text' | 'icon';
    /** Built-in trigger size; custom trigger slots control their own size. */
    triggerSize?: 'sm' | 'md';
    /** 버튼 텍스트 및 접근성 이름 */
    triggerLabel?: string;
    /** 상단 비클릭 라벨 (DropdownMenuLabel) — 구역 안내용 */
    title?: string;
    /** 제어 모드: v-model:open */
    open?: boolean;
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    /** 뷰포트 경계 최소 여백 (flip 기준) */
    collisionPadding?: number;
    /** 트리거 hover 시 자동 오픈 */
    openOnHover?: boolean;
    /** hover 해제 후 닫힘 지연 ms. 너무 짧으면 trigger→content 이동 중 깜빡임 발생. 기본 300 */
    hoverCloseDelay?: number;
    /** 포털 콘텐츠에 추가 클래스 (글로벌 SCSS override 진입점) */
    contentClass?: string;
}

declare interface Props_2 {
    /** v-model 양방향 바인딩 값 */
    modelValue?: string | number;
    /**
     * input HTML type — `search`는 내부적으로 text + 우측 검색 아이콘 자동.
     * `number`는 사용 금지 (한글 IME 깜빡임) → `numberOnly` prop 사용.
     */
    type?: 'text' | 'search' | 'password' | 'email' | 'tel' | 'url';
    /**
     * label 텍스트 — `<label for>` 자동 연결. label slot이 있으면 그것을 우선.
     * `id` prop이 없어도 자동 생성된 id로 연결됨.
     */
    label?: string;
    /**
     * label 시각적 숨김 — DOM에는 있지만 CSS로 숨김. 스크린리더는 인지.
     * search input에서 placeholder만 노출하고 싶을 때.
     */
    labelHidden?: boolean;
    /**
     * 에러 상태 — input에 빨간 테두리 + `aria-invalid="true"` 자동.
     * `errorMessage`가 있으면 별도 지정 안 해도 자동 true.
     */
    error?: boolean;
    /**
     * 에러 메시지 — 비어있지 않으면 `error: true` 자동 + 빨간 텍스트로 표시.
     * input의 `aria-describedby`가 이 메시지로 연결 (desc보다 우선).
     */
    errorMessage?: string;
    /** 입력 영역 플레이스홀더 텍스트 */
    placeholder?: string;
    /** 비활성화 — 입력 차단 + opacity 0.5 */
    disabled?: boolean;
    /** 읽기 전용 — 표시는 정상, 입력만 차단 */
    readonly?: boolean;
    /** 필수 입력 (HTML required) */
    required?: boolean;
    /** autocomplete HTML 속성 (e.g., "email", "current-password", "off") */
    autocomplete?: string;
    /** form submit 시 사용할 input name 속성 */
    name?: string;
    /** label htmlFor와 연결할 input id 속성 */
    id?: string;
    /** 입력 가능한 최대 글자 수 (HTML 표준 maxlength) */
    maxLength?: number;
    /**
     * 최솟값 — `numberOnly=true` 필수. blur 시점에 자동 보정.
     * type=text 사용으로 HTML native 제약 없음.
     */
    min?: string | number;
    /**
     * 최댓값 — `numberOnly=true` 필수. blur 시점에 자동 보정.
     */
    max?: string | number;
    /**
     * 단위 — `numberOnly=true` 필수. blur 시 step 단위로 반올림.
     * 예: `step=0.1` → 0.05 입력 시 0.1로 보정.
     */
    step?: string | number;
    /**
     * 사이즈 — `sm`(30) / `md`(32·기본) / `lg`(34) / `xlg`(36) / `auth`(44·로그인 전용)
     * UiButton과 동일 토큰 사용 → 검색바에서 자동 정렬.
     */
    size?: InputSize;
    /**
     * 아이콘 사이즈 — 미지정 시 `size` 따라감, 명시 시 override (xxs~xlg).
     * 슬롯 내 `<i>`에 `size-N` 클래스 안 붙였을 때만 적용.
     */
    iconSize?: Size;
    /**
     * 모서리 모양 — `rounded`(기본 6px) / `pill`(완전 라운드 — 검색바·필터)
     */
    shape?: 'rounded' | 'pill';
    /**
     * 입력 아래 설명 텍스트 — 별도 `<p class="hint">` 사용 금지, 이 prop 사용
     * input의 `aria-describedby`와 자동 연결.
     */
    desc?: string;
    /**
     * 숫자만 허용 — `type="number"` 사용 금지 정책 대신 사용 (한글 IME 깜빡임 방지).
     * `min/max/step`은 이 prop이 true일 때만 동작.
     */
    numberOnly?: boolean;
    /** `numberOnly=true`일 때 소수점 허용 (예: 0.5) */
    allowDecimal?: boolean;
    /** `numberOnly=true`일 때 음수 부호(-) 허용 */
    allowNegative?: boolean;
    /**
     * 소수점 자릿수 제한 — `allowDecimal=true`일 때만 의미.
     * 입력 즉시 초과 자릿수 제거. 예: `decimals=2` → "0.123" 입력 시 "0.12"로 자동 보정.
     */
    decimals?: number;
    /**
     * 천 단위 콤마 — `numberOnly=true`일 때 자동 적용.
     * 입력/표시 시 "1,234,567" 형태로 포맷. emit 값은 숫자(콤마 제거).
     * 기본값: `numberOnly=true`이면 자동 true.
     */
    useComma?: boolean;
    /**
     * 입력값 삭제 버튼 — 값이 비어있지 않고 disabled/readonly 아닐 때 우측 X 표시.
     * 클릭 시 값 비움 + input re-focus + `clear` 이벤트 발생.
     */
    clearable?: boolean;
    /**
     * 비밀번호 표시/숨김 토글 — `type="password"`일 때만 동작.
     * 눈 아이콘 클릭으로 text↔password 전환.
     */
    showPasswordToggle?: boolean;
    /** 검색 버튼 aria-label (type="search"일 때만, 기본 "검색") */
    searchAriaLabel?: string;
}

declare interface Props_20 {
    modelValue: string;
    tabs: TabItem[];
    /**
     * 모양
     * - line(기본): 탭마다 밑줄
     * - slide: 밑줄 하나가 선택 탭으로 미끄러지며 폭도 맞춰 바뀜
     * - pill: 떨어진 알약 버튼, 선택은 primary 채움
     * - segment: 둥근 회색 트랙 안에서 선택 칩만 진하게 채움
     * - toggle: 사각 트랙 안 같은 폭 버튼, 선택은 primary 채움
     * - card: 브라우저 탭처럼 위만 둥근 상자. 선택 탭은 흰색으로 아래 패널과 이어짐
     * - button: 배경 없는 글자 탭, 선택만 각진 둥근 사각형으로 primary 채움
     * - ghost: button 과 같은 모양, 선택은 옅은 primary 배경 + primary 글자
     * - switch: 옅은 회색 사각 트랙 안에서 선택 칩만 흰 바탕 + primary 글자 (보기 방식 전환 등 작은 도구용)
     */
    variant?: 'line' | 'slide' | 'pill' | 'segment' | 'toggle' | 'card' | 'button' | 'ghost' | 'switch';
    /** 탭 크기 — sm(약 33px·14px 글자) / md(약 38px·15px·기본) / lg(약 44px·16px) */
    size?: 'sm' | 'md' | 'lg';
    /** 정렬 — left / center / right / stretch(균등 분할) */
    align?: 'left' | 'center' | 'right' | 'stretch';
    /** .ui-tab-inner max-width. 빈 값이면 full-width */
    contentMaxWidth?: string;
    /** contentMaxWidth 사용 시 .ui-tab-inner 좌우 padding */
    contentPaddingX?: string;
    /** role="tablist"의 aria-label */
    ariaLabel?: string;
}

declare interface Props_21 {
    modelValue?: DateValue;
    type?: 'date' | 'datetime' | 'month';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    disabled?: boolean;
    /** 선택 해제 버튼 표시 */
    clearable?: boolean;
    locale?: string;
    minValue?: DateValue;
    maxValue?: DateValue;
    /** 트리거 버튼 aria-label — 미지정 시 type 기반 기본값 ("날짜 선택" / "날짜·시간 선택" / "월 선택") */
    triggerLabel?: string;
}

declare interface Props_22 {
    /** items 배열로 간단하게 렌더 (없으면 기본 슬롯 사용) */
    items?: AccordionItemDef[];
    /** single: 하나만 열림 / multiple: 여러 개 동시 열림 */
    type?: 'single' | 'multiple';
    /** v-model — single이면 string, multiple이면 string[] */
    modelValue?: string | string[];
    /** 초기 열림 상태 (uncontrolled) */
    defaultValue?: string | string[];
    /** single 모드에서 열린 항목 다시 클릭 시 닫을 수 있는지 */
    collapsible?: boolean;
    /** 전체 비활성 */
    disabled?: boolean;
    /** 크기 — sm / md(기본) / lg */
    size?: 'sm' | 'md' | 'lg';
    /** 기본 구분선형 / 개별 카드형 */
    variant?: 'divider' | 'card';
}

declare interface Props_23 {
    open?: boolean;
    title?: string;
    width?: string;
    minWidth?: string;
    maxWidth?: string;
    position?: 'right' | 'left';
    overlay?: boolean;
    closeOnOverlayClick?: boolean;
    closeOnEscape?: boolean;
    resizable?: boolean;
    /** 1/2 프리셋 크기 버튼 표시 */
    showResize?: boolean;
    /** 전체화면 버튼 표시 */
    showFullscreen?: boolean;
    /** localStorage 저장 키 — 미지정 시 title 자동 사용 */
    persistKey?: string;
    /** 닫기 전 변경사항 확인 모달 표시 여부 (기본: true) */
    confirmBeforeClose?: boolean;
}

declare interface Props_24 {
    modelValue?: string;
    editable?: boolean;
    placeholder?: string;
}

declare interface Props_25 {
    /** 차트 타입 — bar / line / pie / mixed / radar */
    type: ChartType;
    /** 차트 설정 객체 (categories, data/datasets, colorKey, maxValue 등) */
    config: Record<string, any>;
    /** 범례 표시 여부 */
    showLegend?: boolean;
    /** 범례 위치 — 상단 / 하단 / 왼쪽 / 오른쪽 */
    legendPosition?: 'top' | 'bottom' | 'left' | 'right';
    /** 원형 차트 형태 — 꽉 찬 파이 / 도넛. 중앙 문구가 있으면 도넛이 기본 */
    shape?: 'pie' | 'donut';
    /** 원형 차트 중앙 표시 — 없음 / 총합만 / 퍼센트만 / 총합과 퍼센트 */
    centerText?: 'none' | 'total' | 'percent' | 'total-percent';
    /** 원형 조각 내부 표시 — 숨김 / 수량 / 실제 비율 */
    dataLabelMode?: 'none' | 'value' | 'percent';
    /** 원형 조각 라벨 위치 — 조각 안 / 모두 원 밖(연결선) / 작은 조각만 원 밖. 기본은 조각 안 */
    dataLabelPosition?: 'inside' | 'outside' | 'auto';
    /** 원 밖 라벨 모양 — 연결선+세로줄 정렬 / 조각 끝 점+바로 바깥 글자. 기본은 연결선 */
    outsideLabelStyle?: 'line' | 'dot';
    /** 원형 범례 정보 — 이름만 / 수량만 / 비율만 / 수량과 비율 */
    legendValue?: 'none' | 'value' | 'percent' | 'value-percent';
}

declare interface Props_26 {
    /** 현재 값 */
    value: number;
    /** 최대값 (기본 100) */
    max?: number;
    /** 상단 라벨 텍스트 (#label 슬롯으로도 가능) */
    label?: string;
    /** 퍼센트 텍스트 표시 */
    showValue?: boolean;
    /** 색상 변형 */
    variant?: ProgressVariant;
    /** 바 두께 — sm 6 / md 8 / lg 12px */
    size?: ProgressSize;
}

declare interface Props_3 {
    modelValue?: string | number;
    options: SelectOption[];
    placeholder?: string;
    label?: string;
    labelHidden?: boolean;
    required?: boolean;
    id?: string;
    disabled?: boolean;
    size?: SelectSize;
    shape?: 'rounded' | 'pill';
    error?: boolean;
    /**
     * 에러 메시지 — 비어있지 않으면 `error: true` 자동 + 빨간 텍스트로 표시.
     */
    errorMessage?: string;
    desc?: string;
}

declare interface Props_4 {
    modelValue?: Array<string | number>;
    options: MultiSelectOption[];
    placeholder?: string;
    id?: string;
    name?: string;
    disabled?: boolean;
    size?: SelectSize;
    shape?: 'rounded' | 'pill';
    /** 선택 개수가 이 값을 초과하면 "첫번째 외 N건"으로 축약 표시 (기본 2) */
    maxLabels?: number;
}

declare interface Props_5 {
    open?: boolean;
    /** [호환] 레거시 단방향 :is-open 지원. open 미지정 시 사용. v-model:open 전환 후 제거 예정 */
    isOpen?: boolean;
    title?: string;
    /** 스크린리더용 설명(접근성). 지정 시 헤더 아래 노출, 미지정 시 sr-only fallback */
    description?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    showClose?: boolean;
    showOverlay?: boolean;
    showFullscreen?: boolean;
    /** 열릴 때부터 전체화면으로 시작 (기본 false). showFullscreen과 함께 쓰면 헤더 버튼으로 축소할 수 있다 */
    defaultFullscreen?: boolean;
    closeOnOverlayClick?: boolean;
    closeOnEscape?: boolean;
    customClass?: string;
    maxWidth?: string;
}

declare interface Props_6 {
    /** 아이콘 클래스명 (예: 'icon-search') */
    icon?: string;
    /** 메인 텍스트 */
    title?: string;
    /** 보조 설명 */
    description?: string;
}

declare interface Props_7 {
    /** 이미지 URL */
    src?: string;
    /** 접근성 라벨 */
    alt?: string;
    /** 사용자 이름 (이니셜 추출 + 배경색 결정) */
    name?: string;
    /** 크기: 디자인 토큰 또는 커스텀 px */
    size?: Size | number;
    /** 형태 (기본: circle) */
    shape?: AvatarShape;
    /** 배경색 수동 지정 (없으면 name 해시 기반) */
    color?: string;
}

declare interface Props_8 {
    /** 최대 표시 수 (초과분 "+N") */
    max?: number;
    /** 자식에 전파할 사이즈 */
    size?: Size | number;
    /** 겹침 정도 (px) */
    overlap?: number;
}

declare interface Props_9 {
    /** 시맨틱 variant — 도메인 특화 색은 colorHex 사용 */
    variant?: BadgeVariant;
    size?: BadgeSize;
    /** 기본은 둥근 사각형, pill은 알약형 */
    shape?: 'rounded' | 'pill';
    /** 왼쪽 상태 점. 왼쪽 아이콘 슬롯이 있으면 아이콘 우선 */
    dot?: boolean;
    /** 아이콘 only (정사각형, 텍스트 미렌더) */
    iconOnly?: boolean;
    /** 지정 시 variant 색상 대신 이 컬러 기반(text + bg tinted)으로 표시. 6자리/3자리 hex 지원 */
    colorHex?: string;
    /** 배경 투명도 (0~1). 기본 0.12 */
    bgAlpha?: number;
}

declare type RadioValue = string | number | boolean;

/** 별점 아이콘 크기 — 12 / 14 / 16 / 24 / 32 / 40 / 48px */
export declare const RATE_SIZES: readonly ["xxs", "xs", "sm", "md", "lg", "xlg", "auth"];

export declare type RateSize = (typeof RATE_SIZES)[number];

/**
 * 셀렉트 트리거(UiSelect) —
 * xs(26)는 DatePicker 내부 년/월 등 좁은 영역용.
 * xlg(36) / auth(44) 포함.
 */
export declare const SELECT_SIZES: readonly ["xs", "sm", "md", "lg", "xlg", "auth"];

export declare interface SelectOption {
    label: string;
    value: string | number;
    disabled?: boolean;
}

export declare type SelectSize = (typeof SELECT_SIZES)[number];

export declare type Shape = (typeof SHAPES)[number];

export declare const SHAPES: readonly ["rounded", "pill", "circle"];

export declare type Size = (typeof SIZES)[number];

/** 액션 컴포넌트용(UiButton 등) — xxs(24) / xs(26) / sm(30) / md(32) / lg(34) / xlg(36) */
export declare const SIZES: readonly ["xxs", "xs", "sm", "md", "lg", "xlg"];

export declare interface TabItem {
    /** 탭 라벨 */
    label: string;
    /** 고유 식별자 — v-model 값과 매칭 */
    value: string;
    /** 아이콘 클래스명 (예: 'icon-edit') */
    icon?: string;
    /** Lucide 아이콘 이름 (kebab-case, 예: 'book-open'). UiIcon 으로 그린다. icon 보다 우선 */
    iconName?: string;
    /** 우측 카운트 배지 (예: 미확인 개수) */
    count?: number | string;
    /** 비활성 — 클릭/키보드 모두 차단 */
    disabled?: boolean;
}

export declare interface TableColumn {
    key: string;
    label: string;
    width?: string;
    /** 가로 스크롤 시 왼쪽에 고정. 여러 열 지정 가능. */
    sticky?: 'left';
    align?: 'left' | 'center' | 'right';
    /** 인접한 같은 값을 세로 병합. 정렬·필터 후 재계산, 빈 값은 병합하지 않음. draggable 모드에서는 비활성. */
    mergeRows?: boolean;
    headerAlign?: 'left' | 'center' | 'right';
    sortable?: boolean;
    sortType?: 'auto' | 'string' | 'number' | 'date';
    /** 컬럼 헤더에 필터 드롭다운 표시 */
    filterable?: boolean;
    /** 필터 옵션 목록 — 첫 번째 항목(value='')을 '전체'로 사용 */
    filterOptions?: TableFilterOption[];
    /** 뷰포트가 이 px 이하일 때 칼럼 숨김 */
    hideBelow?: number;
}

export declare interface TableFilterOption {
    label: string;
    value: string;
}

/** 내부 toast 항목 — UiToast.vue 렌더용 */
export declare interface ToastItem {
    id: number;
    message: string;
    type: ToastType;
    duration: number;
    placement: ToastPlacement;
}

/** openToast 호출 옵션 */
export declare interface ToastOptions {
    message: string;
    type?: ToastType;
    /** 표시 시간(ms). 기본 2500. 0 이하면 자동 닫기 비활성 (수동 close만) */
    duration?: number;
    placement?: ToastPlacement;
}

/** Toast 표시 위치 — 4 placement별로 별도 stack */
export declare type ToastPlacement = 'top-center' | 'top-right' | 'bottom-center' | 'bottom-right';

/** Toast 시멘틱 타입 */
export declare type ToastType = 'success' | 'error' | 'warning' | 'info';

export declare interface TransferItem {
    id: string;
    label: string;
    description?: string;
    disabled?: boolean;
}

export declare interface TreeMenuItem {
    id: string;
    label: string;
    icon?: string;
    disabled?: boolean;
    children?: TreeMenuItem[];
}

export declare type TreeMenuVariant = 'basic' | 'minimal' | 'hierarchy';

export declare const UiAccordion: __VLS_WithTemplateSlots_20<typeof __VLS_component_20, __VLS_TemplateResult_20["slots"]>;

export declare const UiAlert: __VLS_WithTemplateSlots_10<typeof __VLS_component_10, __VLS_TemplateResult_10["slots"]>;

export declare const UiAvatar: DefineComponent<Props_7, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_7> & Readonly<{}>, {
size: Size | number;
shape: AvatarShape;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLSpanElement>;

export declare const UiAvatarGroup: __VLS_WithTemplateSlots_11<typeof __VLS_component_11, __VLS_TemplateResult_11["slots"]>;

export declare const UiBadge: __VLS_WithTemplateSlots_12<typeof __VLS_component_12, __VLS_TemplateResult_12["slots"]>;

export declare const UiBadgeGroup: __VLS_WithTemplateSlots_13<typeof __VLS_component_13, __VLS_TemplateResult_13["slots"]>;

export declare const UiButton: __VLS_WithTemplateSlots_4<typeof __VLS_component_4, __VLS_TemplateResult_4["slots"]>;

export declare const UiCalendarMonth: __VLS_WithTemplateSlots_22<DefineComponent<    {
/** 표시할 연도 */
year: number;
/** 표시할 월 (1-12) */
month: number;
/** 일정 목록 */
events?: CalendarMonthEvent[];
/** 선택된 날짜 'YYYY-MM-DD' */
selectedDate?: string;
/** 오늘 날짜 'YYYY-MM-DD' — 미지정 시 실제 오늘 (테스트/스토리에서 주입) */
today?: string;
/** 한 칸에 표시할 최대 레인 수 (초과분은 +N) */
maxLanes?: number;
/** 좌우 스와이프로 월 전환 */
swipeable?: boolean;
/** 요일 헤더 표시 */
showWeekdays?: boolean;
}, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:year": (year: number) => any;
"update:month": (month: number) => any;
"change-month": (value: {
year: number;
month: number;
}) => any;
"select-date": (date: string) => any;
"select-event": (event: CalendarMonthEvent) => any;
}, string, PublicProps, Readonly<{
/** 표시할 연도 */
year: number;
/** 표시할 월 (1-12) */
month: number;
/** 일정 목록 */
events?: CalendarMonthEvent[];
/** 선택된 날짜 'YYYY-MM-DD' */
selectedDate?: string;
/** 오늘 날짜 'YYYY-MM-DD' — 미지정 시 실제 오늘 (테스트/스토리에서 주입) */
today?: string;
/** 한 칸에 표시할 최대 레인 수 (초과분은 +N) */
maxLanes?: number;
/** 좌우 스와이프로 월 전환 */
swipeable?: boolean;
/** 요일 헤더 표시 */
showWeekdays?: boolean;
}> & Readonly<{
"onUpdate:year"?: ((year: number) => any) | undefined;
"onUpdate:month"?: ((month: number) => any) | undefined;
"onChange-month"?: ((value: {
year: number;
month: number;
}) => any) | undefined;
"onSelect-date"?: ((date: string) => any) | undefined;
"onSelect-event"?: ((event: CalendarMonthEvent) => any) | undefined;
}>, {
events: CalendarMonthEvent[];
selectedDate: string;
today: string;
maxLanes: number;
swipeable: boolean;
showWeekdays: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>, {
    event?(_: {
        event: CalendarMonthEvent;
        span: CalendarEventSpan;
    }): any;
}>;

export declare const UiChart: DefineComponent<Props_25, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_25> & Readonly<{}>, {
showLegend: boolean;
legendPosition: "top" | "bottom" | "left" | "right";
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiCheckbox: __VLS_WithTemplateSlots_14<typeof __VLS_component_14, __VLS_TemplateResult_14["slots"]>;

export declare const UiCloseButton: DefineComponent<__VLS_Props_9, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
click: (event: MouseEvent) => any;
}, string, PublicProps, Readonly<__VLS_Props_9> & Readonly<{
onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
size: CloseButtonSize;
disabled: boolean;
ariaLabel: string;
tone: CloseButtonTone;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLButtonElement>;

export declare const UiConfirm: DefineComponent<    {}, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, true, {}, any>;

export declare const UiDatePicker: __VLS_WithTemplateSlots_19<typeof __VLS_component_19, __VLS_TemplateResult_19["slots"]>;

export declare const UiDateRangePicker: DefineComponent<__VLS_Props_11, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: DateRange) => any;
}, string, PublicProps, Readonly<__VLS_Props_11> & Readonly<{
"onUpdate:modelValue"?: ((value: DateRange) => any) | undefined;
}>, {
size: "xs" | "sm" | "md" | "lg";
disabled: boolean;
modelValue: DateRange;
clearable: boolean;
mode: "separate" | "range";
locale: string;
minValue: DateValue;
maxValue: DateValue;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiDrawer: __VLS_WithTemplateSlots_21<typeof __VLS_component_21, __VLS_TemplateResult_21["slots"]>;

export declare const UiDropdownMenu: __VLS_WithTemplateSlots_18<typeof __VLS_component_18, __VLS_TemplateResult_18["slots"]>;

export declare const UiEmpty: __VLS_WithTemplateSlots_8<typeof __VLS_component_8, __VLS_TemplateResult_8["slots"]>;

export declare const UiFileList: DefineComponent<__VLS_Props_12, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
delete: (file: FileItem) => any;
}, string, PublicProps, Readonly<__VLS_Props_12> & Readonly<{
onDelete?: ((file: FileItem) => any) | undefined;
}>, {
layout: "list" | "grid";
deletable: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

export declare const UiFileUpload: DefineComponent<__VLS_Props_13, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
upload: (file: File) => any;
reject: (message: string) => any;
}, string, PublicProps, Readonly<__VLS_Props_13> & Readonly<{
onUpload?: ((file: File) => any) | undefined;
onReject?: ((message: string) => any) | undefined;
}>, {
variant: "button" | "dropzone" | "horizontal";
disabled: boolean;
loading: boolean;
label: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
input: HTMLInputElement;
}, HTMLDivElement>;

export declare const UiFilterBar: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;

export declare const UiFormField: __VLS_WithTemplateSlots_3<typeof __VLS_component_3, __VLS_TemplateResult_3["slots"]>;

export declare const UiIcon: DefineComponent<__VLS_Props_10, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_10> & Readonly<{}>, {
size: string | number;
strokeWidth: number;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;

export declare const UiInput: __VLS_WithTemplateSlots_6<typeof __VLS_component_6, __VLS_TemplateResult_6["slots"]>;

export declare const UiLoading: DefineComponent<Props_11, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<Props_11> & Readonly<{}>, {
variant: "ring" | "bars";
size: "md" | "lg";
text: string;
overlay: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiMarkdownEditor: DefineComponent<Props_24, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: string) => any;
}, string, PublicProps, Readonly<Props_24> & Readonly<{
"onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
placeholder: string;
modelValue: string;
editable: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
sourceRef: HTMLTextAreaElement;
}, HTMLDivElement>;

export declare const UiModal: __VLS_WithTemplateSlots_7<typeof __VLS_component_7, __VLS_TemplateResult_7["slots"]>;

export declare const UiMultiSelect: DefineComponent<Props_4, {
focus: () => void;
}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: (string | number)[]) => any;
change: (value: (string | number)[]) => any;
}, string, PublicProps, Readonly<Props_4> & Readonly<{
"onUpdate:modelValue"?: ((value: (string | number)[]) => any) | undefined;
onChange?: ((value: (string | number)[]) => any) | undefined;
}>, {
size: SelectSize;
shape: "rounded" | "pill";
disabled: boolean;
placeholder: string;
id: string;
modelValue: Array<string | number>;
name: string;
maxLabels: number;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiPageHeader: __VLS_WithTemplateSlots_9<typeof __VLS_component_9, __VLS_TemplateResult_9["slots"]>;

export declare const UiPagination: DefineComponent<Props_18, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (page: number) => any;
change: (page: number) => any;
}, string, PublicProps, Readonly<Props_18> & Readonly<{
"onUpdate:modelValue"?: ((page: number) => any) | undefined;
onChange?: ((page: number) => any) | undefined;
}>, {
align: "left" | "center" | "right" | "between";
pageSize: number;
totalLabel: string;
prevLabel: string;
nextLabel: string;
showTotal: boolean;
showRange: boolean;
showFirstLast: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiProgress: __VLS_WithTemplateSlots_23<typeof __VLS_component_22, __VLS_TemplateResult_22["slots"]>;

export declare const UiRadio: __VLS_WithTemplateSlots_15<typeof __VLS_component_15, __VLS_TemplateResult_15["slots"]>;

export declare const UiRate: __VLS_WithTemplateSlots_16<typeof __VLS_component_16, __VLS_TemplateResult_16["slots"]>;

export declare const UiSelect: DefineComponent<Props_3, {
focus: () => void;
}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: string | number) => any;
change: (value: string | number) => any;
}, string, PublicProps, Readonly<Props_3> & Readonly<{
"onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
onChange?: ((value: string | number) => any) | undefined;
}>, {
size: SelectSize;
shape: "rounded" | "pill";
disabled: boolean;
label: string;
desc: string;
placeholder: string;
id: string;
error: boolean;
required: boolean;
modelValue: string | number;
labelHidden: boolean;
errorMessage: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiSkeleton: DefineComponent<__VLS_Props_4, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props_4> & Readonly<{}>, {
shape: "text" | "block" | "circle";
label: string;
lines: number;
width: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiTab: DefineComponent<Props_20, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: string) => any;
change: (value: string) => any;
}, string, PublicProps, Readonly<Props_20> & Readonly<{
"onUpdate:modelValue"?: ((value: string) => any) | undefined;
onChange?: ((value: string) => any) | undefined;
}>, {
variant: "line" | "slide" | "pill" | "segment" | "toggle" | "card" | "button" | "ghost" | "switch";
size: "sm" | "md" | "lg";
ariaLabel: string;
align: "left" | "center" | "right" | "stretch";
contentMaxWidth: string;
contentPaddingX: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {
innerRef: HTMLDivElement;
}, HTMLDivElement>;

export declare const UiTable: <TRow extends Record<string, unknown> = Record<string, unknown>>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_expose?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: __VLS_PrettifyLocal<Pick<Partial<{}> & Omit<{
        readonly "onRow-click"?: ((row: TRow, index: number) => any) | undefined;
        readonly "onFilter-change"?: ((filters: Record<string, string>) => any) | undefined;
        readonly "onUpdate:data"?: ((rows: TRow[]) => any) | undefined;
        readonly "onReorder-end"?: (() => any) | undefined;
    } & VNodeProps & AllowedComponentProps & ComponentCustomProps, never>, "onRow-click" | "onFilter-change" | "onUpdate:data" | "onReorder-end"> & UiTableProps<TRow> & Partial<{}>> & PublicProps;
    expose(exposed: ShallowUnwrapRef<    {}>): void;
    attrs: any;
    slots: Partial<Record<`header-${string}`, (_: {
        column: TableColumn;
        isSortable: boolean;
        sortOrder: "" | "desc" | "asc";
        onSort: () => void;
    }) => any>> & Partial<Record<`cell-${string}`, (_: {
        row: any;
        value: any;
        index: any;
    }) => any>> & Partial<Record<`cell-${string}`, (_: {
        row: TRow;
        value: unknown;
        index: number;
    }) => any>> & {
        empty?(_: {}): any;
        'empty-action'?(_: {}): any;
    };
    emit: ((evt: "row-click", row: TRow, index: number) => void) & ((evt: "filter-change", filters: Record<string, string>) => void) & ((evt: "update:data", rows: TRow[]) => void) & ((evt: "reorder-end") => void);
}>) => VNode<RendererNode, RendererElement, {
[key: string]: any;
}> & {
    __ctx?: Awaited<typeof __VLS_setup>;
};

declare interface UiTableProps<TRow extends Record<string, unknown> = Record<string, unknown>> {
    columns: TableColumn[];
    data: TRow[];
    stickyHeader?: boolean;
    maxHeight?: string;
    /** 빈 상태 텍스트 — UiEmpty의 title로 전달 */
    emptyText?: string;
    /** 빈 상태 아이콘 (예: 'icon-search') — UiEmpty의 icon으로 전달 */
    emptyIcon?: string;
    /** 빈 상태 보조 설명 — UiEmpty의 description으로 전달 */
    emptyDescription?: string;
    clickable?: boolean;
    /** 테이블 크기: 'md'(기본) | 'sm'(컴팩트) */
    size?: 'md' | 'sm';
    /**
     * 선택 행 강조용: `row[selectedRowKey] === selectedRowValue` 일 때 `is-selected` 적용.
     * Controlled 모드 활성화 조건: `selectedRowKey`가 truthy + `selectedRowValue !== undefined`.
     * `0`, `''`, `false` 같은 falsy 값도 정상 선택 가능 (=== 비교).
     */
    selectedRowKey?: string;
    selectedRowValue?: unknown;
    /** 컬럼 세로 구분선 표시 여부 (기본: true) */
    bordered?: boolean;
    /** 헤더 오른쪽 경계를 드래그해 열 너비 조절 */
    resizable?: boolean;
    /** 열 리사이즈 최소 너비(px) */
    minColumnWidth?: number;
    /**
     * 드래그 재정렬 모드 — 활성 시 정렬/필터 UI 비활성, 행 순서를 `v-model:data`로 반영.
     * (vuedraggable 지연 로드 — 이 모드일 때만 번들 로드)
     */
    draggable?: boolean;
    /** 행 고유키 (일반·드래그 공통) (기본 'id') */
    itemKey?: string;
    /** draggable 핸들 셀렉터 (예: '.drag-handle') — 미지정 시 행 전체 드래그 */
    dragHandle?: string;
    /** draggable 애니메이션 ms (기본 200) */
    dragAnimation?: number;
}

export declare const UiTableToolbar: __VLS_WithTemplateSlots_2<typeof __VLS_component_2, __VLS_TemplateResult_2["slots"]>;

export declare const UiTextarea: DefineComponent<Props_16, {
focus: () => void | undefined;
blur: () => void | undefined;
el: Ref<HTMLTextAreaElement | null, HTMLTextAreaElement | null>;
}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: string) => any;
}, string, PublicProps, Readonly<Props_16> & Readonly<{
"onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
size: "sm" | "md" | "lg";
disabled: boolean;
label: string;
desc: string;
placeholder: string;
id: string;
error: boolean;
required: boolean;
modelValue: string;
labelHidden: boolean;
errorMessage: string;
readonly: boolean;
maxLength: number;
border: boolean;
rows: number;
resizable: boolean;
autoResize: boolean;
maxRows: number;
radius: "sm" | "base" | "lg";
spellcheck: boolean;
showCounter: boolean;
expandable: boolean;
expandMode: "modal" | "fullscreen";
}, {}, {}, {}, string, ComponentProvideOptions, false, {
textareaRef: HTMLTextAreaElement;
expandTextareaRef: HTMLTextAreaElement;
}, HTMLDivElement>;

export declare const UiToast: DefineComponent<    {}, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, true, {}, any>;

export declare const UiToggle: DefineComponent<Props_12, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
"update:modelValue": (value: boolean) => any;
change: (value: boolean) => any;
}, string, PublicProps, Readonly<Props_12> & Readonly<{
"onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
onChange?: ((value: boolean) => any) | undefined;
}>, {
disabled: boolean;
label: string;
id: string;
labelHidden: boolean;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, HTMLDivElement>;

export declare const UiTooltip: __VLS_WithTemplateSlots_17<typeof __VLS_component_17, __VLS_TemplateResult_17["slots"]>;

export declare const UiTransfer: __VLS_WithTemplateSlots_5<typeof __VLS_component_5, __VLS_TemplateResult_5["slots"]>;

export declare const UiTreeMenu: DefineComponent<__VLS_Props_6, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
select: (item: TreeMenuItem) => any;
"update:modelValue": (id: string) => any;
}, string, PublicProps, Readonly<__VLS_Props_6> & Readonly<{
onSelect?: ((item: TreeMenuItem) => any) | undefined;
"onUpdate:modelValue"?: ((id: string) => any) | undefined;
}>, {
variant: TreeMenuVariant;
title: string;
searchable: boolean;
defaultExpandedIds: string[];
}, {}, {}, {}, string, ComponentProvideOptions, false, {
tree: HTMLDivElement;
}, HTMLElement>;

export declare const useChart: () => {
    chartId: string;
    legendId: string;
    createChart: (type: ChartType, config: any) => void;
    updateChart: (type: ChartType, newData: any) => void;
    destroyChart: () => void;
};

export { }
