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

const selectedTags = ref<string[]>([]);

// クリックするたびに追加・削除されるタグの箱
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
</script>

<template>
  <div>
    <h1>地域一覧</h1>

    <ul>
      <li v-for="tag in allTags" :key="tag">
        <button
          :class="{ active: selectedTags.includes(tag) }"
          type="button"
          @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>
      </li>
    </ul>

    <!-- 選択されたタグ -->
    <p style="font-weight: bold; text-align: center">選択されたタグ</p>
    <ul>
      <li v-for="tag in selectedTags" :key="tag">
        <p>{{ tag }}</p>
      </li>
    </ul>

    <!-- 絞り込み後の地域一覧 -->
    <p v-if="filteredAreas.length === 0">
      条件に合う地域が見つかりませんでした。
    </p>
    <ul v-else>
      <li v-for="area in filteredAreas" :key="area.id">
        <h2>{{ area.name }}</h2>
        <p>{{ area.catchphrase }}</p>
        <p>{{ area.tags.join(', ') }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* このコンポーネント内の要素にだけ適用される */
h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
  text-align: center;
}
ul {
  list-style-type: none;
  padding: 0;
}

li {
  margin: 0.5rem 0;
  background-color: #f0f0f0;
  text-align: center;
}

li h2 {
  margin: 0.5rem 0;
  font-size: 1.5rem;
}

li p {
  margin: 0.25rem 0;
  font-size: 1rem;
}

li button {
  width: 100%;
  cursor: pointer;
}

button.active {
  background-color: #007bff;
  color: white;
}
</style>
