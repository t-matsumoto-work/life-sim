<script setup lang="ts">
// 地域データの形（W2で shared/types/area.ts に移す）
type Area = {
  id: string;
  name: string;
  prefecture: string;
  catchphrase: string;
  tags: string[];
  rentAverage?: number;
  thumbnailMediaId: string;
  mediaIds: string[];
};

// 地域の固定データ（W4でAPIから取るように変える）
const areas: Area[] = [
  {
    id: 'kichijoji',
    name: '吉祥寺',
    prefecture: '東京都',
    catchphrase: '公園とカフェがそろう街',
    tags: ['カフェが多い', '公園が近い', '駅が近い'],
    rentAverage: 90000,
    thumbnailMediaId: 'kichijoji-thumb',
    mediaIds: [],
  },
  {
    id: 'fussa',
    name: '福生',
    prefecture: '東京都',
    catchphrase: 'アメリカンな街',
    tags: ['アメリカン', '米軍基地が近い'],
    rentAverage: 70000,
    thumbnailMediaId: 'fussa-thumb',
    mediaIds: [],
  },
  {
    id: 'kawagoe',
    name: '川越',
    prefecture: '埼玉県',
    catchphrase: '小江戸の街',
    tags: ['歴史的建造物が多い', '観光地', '自然が多い'],
    rentAverage: 60000,
    thumbnailMediaId: 'kawagoe-thumb',
    mediaIds: [],
  },
  {
    id: 'kawasaki',
    name: '川崎',
    prefecture: '神奈川県',
    catchphrase: '工業地帯の街',
    tags: ['工業地帯', '工場夜景', '駅が近い', 'カフェが多い'],
    rentAverage: 80000,
    thumbnailMediaId: 'kawasaki-thumb',
    mediaIds: [],
  },
  {
    id: 'yokohama',
    name: '横浜',
    prefecture: '神奈川県',
    catchphrase: '港町の街',
    tags: ['港町', '観光地', '駅が近い', 'カフェが多い'],
    rentAverage: 85000,
    thumbnailMediaId: 'yokohama-thumb',
    mediaIds: [],
  },
];

// すべての地域のタグを1つの箱に集め、同じタグは1つだけ残して、一覧にする
const allTags = [...new Set(areas.flatMap((area) => area.tags))];

// クリックするたびに追加・削除されるタグの箱
const selectedTags = ref<string[]>([]);


function toggleTag(tag: string) {
  // もし selectedTags にこの tag が含まれていたら
  if (selectedTags.value.includes(tag)) {
    // 取り除く
    selectedTags.value = selectedTags.value.filter((t) => t !== tag);
  } else {
    // 含まれていなければ加える
    selectedTags.value.push(tag);
  }
}

// 絞り込み
const filteredAreas = computed(() => {
  return areas.filter((area) => {
    return selectedTags.value.every((tag) => area.tags.includes(tag));
  });
});

// リセット
function resetSelectedTags() {
  selectedTags.value = [];
}
</script>

<template>
  <div class="area-list">
    <h1 class="area-list__title">地域一覧</h1>

    <!-- タグの選択（押すたびに選択・解除が切り替わる） -->
    <ul class="area-list__tags">
      <li v-for="tag in allTags" :key="tag">
        <button
          type="button"
          class="area-list__tag-button"
          :class="{
            'area-list__tag-button--active': selectedTags.includes(tag),
          }"
          :aria-pressed="selectedTags.includes(tag)"
          @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>
      </li>
    </ul>

    <!-- 選択されたタグ（見出しとリセットボタンを1行に並べる） -->
    <div class="area-list__selected-header">
      <p class="area-list__selected-label">選択されたタグ</p>
      <!-- 選択解除ボタン -->
      <button
        type="button"
        class="area-list__reset-button"
        :disabled="selectedTags.length === 0"
        @click="resetSelectedTags"
      >
        リセット
      </button>
    </div>
    <ul class="area-list__selected-tags">
      <li
        v-for="tag in selectedTags"
        :key="tag"
        class="area-list__selected-tag"
      >
        {{ tag }}
      </li>
    </ul>

    <!-- 絞り込み後の地域一覧 -->
    <p v-if="filteredAreas.length === 0" class="area-list__empty">
      条件に合う地域が見つかりませんでした。
    </p>
    <ul v-else class="area-list__areas">
      <li v-for="area in filteredAreas" :key="area.id" class="area-list__area">
        <h2 class="area-list__area-name">{{ area.name }}</h2>
        <p class="area-list__area-catchphrase">{{ area.catchphrase }}</p>
        <p class="area-list__area-tags">{{ area.tags.join(', ') }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
// 地域一覧ページ。クラス名は本家 BEM（Block = area-list）。
// スマホ幅を基本に書く（モバイルファースト）。PC 向けの切り替えは W2 で mixin を用意してから足す。
.area-list {
  max-width: 40rem; // PC で横に広がりすぎないようにする
  margin-inline: auto;
  padding: var(--space-md);

  &__title {
    margin-bottom: var(--space-lg);
    font-size: var(--font-size-xl);
    text-align: center;
  }

  // タグの選択ボタン（チップ型。折り返して並べる）
  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    margin-bottom: var(--space-lg);
    list-style: none;
  }

  &__tag-button {
    padding: var(--space-xs) var(--space-md);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    background-color: var(--color-bg);
    color: var(--color-text);
    font-size: var(--font-size-sm);
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }

    &--active {
      border-color: var(--color-accent);
      background-color: var(--color-accent);
      color: var(--color-on-accent);
    }
  }

  // 選択されたタグ
  &__selected-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
    margin-bottom: var(--space-xs);
  }

  &__selected-label {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
    font-weight: bold;
  }

  // タグのボタンと同じチップ型で、控えめな見た目にする
  &__reset-button {
    padding: 0 var(--space-sm);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    background-color: var(--color-bg);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }

    // 何も選んでいないときは押せないことが分かる見た目にする
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  &__selected-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs) var(--space-sm);
    min-height: 1.5em; // 何も選んでいないときに下の一覧が上下に動かないようにする
    margin-bottom: var(--space-lg);
    list-style: none;
  }

  &__selected-tag {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }

  // 0件のとき
  &__empty {
    padding: var(--space-lg);
    color: var(--color-text-muted);
    text-align: center;
  }

  // 地域の一覧（W2 で AreaCard に切り出す）
  &__areas {
    display: grid;
    gap: var(--space-md);
    list-style: none;
  }

  &__area {
    padding: var(--space-md);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  &__area-name {
    margin-bottom: var(--space-xs);
    font-size: var(--font-size-lg);
  }

  &__area-tags {
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }
}
</style>
