import request from '@/utils/request'

//文章分类信息
const channelList = [
        {
            "id": 44173,
            "cate_name": "影视资讯",
            "cate_alias": "film"
        },
        {
            "id": 45007,
            "cate_name": "体育新闻",
            "cate_alias": "sports"
        },
        {
            "id": 45296,
            "cate_name": "网络游戏",
            "cate_alias": "game"
        },
        {
            "id": 45376,
            "cate_name": "音乐娱乐",
            "cate_alias": "music"
        },
        {
            "id": 45420,
            "cate_name": "电子竞技",
            "cate_alias": "Esports"
        },
        {
            "id": 45426,
            "cate_name": "科技新闻",
            "cate_alias": "technology"
        }
    ]

//获取文章分类接口
export const getArticleCategoryService = () =>{
  return Promise.resolve({
    code:0,
    data: [...channelList]
  })
}
//添加文章分类接口
export const addArticleCategoryService = (data) =>{
  channelList.push({
    id: Date.now(),
    cate_name:data.cate_name,
    cate_alias:data.cate_alias
  })
  return Promise.resolve({
    code:0,
    msg:'添加成功',
    data:channelList
  })
}

//编辑文章分类
export const editCategoryService = ( data )=>{
   return new Promise((resolve, reject) => {
    // 找到对应的分类
    const index = channelList.findIndex(item => item.id === data.id)
    
    if (index === -1) {
      // 没找到就返回错误
      reject({
        code: 1,
        msg: "分类不存在"
      })
      return
    }

    // 更新分类信息
    channelList[index] = { ...channelList[index], ...data }
    resolve({
      code: 0,
      msg: "更新成功",
      data:channelList
    })
  })
}
//删除文章分类
export const deletArticleCategoryService = ( row )=>{
  return new Promise((resolve, reject) => {
    // 找到对应的分类
   const index = channelList.findIndex(item => item.id === row.id)

    // 删除分类
    if(index ===- 1){
      reject({
        code:1,
        msg:'分类不存在'
      })
    }
    else{
      channelList.splice(index,1)
      resolve({
        code:0,
        msg:'删除成功',
        data:channelList
      })
    }
  })
}

//模拟后端文章数据
let articleList = [{
  cate_id:5961,
  title:'震撼！中国男足晋级世界杯',
  pub_date:'2022-11-11 14:53',
  state:'已发布',
  cate_name:'体育新闻'
 },{
  cate_id:5962,
  title:'中国航天员首次进入太空',
  pub_date:'2026-1-11 11:34',
  state:'已发布',
  cate_name:'科技新闻'
 },{
  cate_id:5963,
  title:'苹果1000问世，你用到第几代了',
  pub_date:'3000-4-11 11:34',
  state:'未发布',
  cate_name:'科技新闻'
 },
  {
    "cate_id": 5964,
    "title": "王者荣耀全球总决赛中国队夺冠，选手奖金破亿",
    "pub_date": "2025-11-20 22:15",
    "state": "已发布",
    "cate_name": "电子竞技"
  },
  {
    "cate_id": 5965,
    "title": "周杰伦世界巡演北京站，全息投影技术重现经典舞台",
    "pub_date": "2024-8-30 19:45",
    "state": "未发布",
    "cate_name": "音乐娱乐"
  },
  {
    "cate_id": 5966,
    "title": "中国女足世界杯夺冠，王霜荣膺金球奖",
    "pub_date": "2027-7-18 23:30",
    "state": "已发布",
    "cate_name": "体育新闻"
  },
  {
    "cate_id": 5967,
    "title": "《流浪地球3》春节档上映，首日票房突破15亿",
    "pub_date": "2030-2-10 12:00",
    "state": "已发布",
    "cate_name": "影视资讯"
  },
  {
    "cate_id": 5968,
    "title": "电竞正式成为奥运会项目，中国队目标三金",
    "pub_date": "2028-6-15 14:20",
    "state": "已发布",
    "cate_name": "体育新闻"
  },
  {
    "cate_id": 5969,
    "title": "《原神》联动故宫博物院，推出限定文化皮肤",
    "pub_date": "2024-9-28 10:05",
    "state": "未发布",
    "cate_name": "网络游戏"
  },
  {
    "cate_id": 5970,
    "title": "漫威《复仇者联盟6》开拍，初代英雄集体回归",
    "pub_date": "2026-3-22 17:50",
    "state": "未发布",
    "cate_name": "影视资讯"
  },
  {
    "cate_id": 5971,
    "title": "Taylor Swift亚洲巡演新增上海站，门票30秒售罄",
    "pub_date": "2025-4-5 20:10",
    "state": "已发布",
    "cate_name": "音乐娱乐"
  },
  {
    "cate_id": 5972,
    "title": "NBA球星库里首次访华，与中国篮球少年切磋技艺",
    "pub_date": "2024-7-12 15:35",
    "state": "已发布",
    "cate_name": "体育新闻"
  },
  {
    "cate_id": 5973,
    "title": "暴雪国服正式回归，《魔兽世界》怀旧服同步上线",
    "pub_date": "2024-12-25 09:00",
    "state": "未发布",
    "cate_name": "网络游戏"
  },
  {
    cate_id: 5974,
    title: '中国男篮奥运预选赛力克强敌，晋级巴黎奥运会',
    pub_date: '2024-2-25 16:20',
    state: '已发布',
    cate_name: '体育新闻'
  },
  {
    cate_id: 5975,
    title: '中国量子计算机实现算力突破，达到国际领先水平',
    pub_date: '2024-3-15 10:30',
    state: '已发布',
    cate_name: '科技新闻'
  },
  {
    cate_id: 5976,
    title: '《英雄联盟》S15全球总决赛落户上海，奖金池创纪录',
    pub_date: '2025-8-20 19:45',
    state: '未发布',
    cate_name: '电子竞技'
  },
  {
    cate_id: 5977,
    title: '林俊杰"JJ20"世界巡回演唱会启动，全新科技舞台震撼亮相',
    pub_date: '2024-5-18 21:15',
    state: '已发布',
    cate_name: '音乐娱乐'
  },
  {
    cate_id: 5978,
    title: '《封神第二部》暑期档定档，特效制作全面升级',
    pub_date: '2024-7-10 13:25',
    state: '未发布',
    cate_name: '影视资讯'
  },
  {
    cate_id: 5979,
    title: '《崩坏：星穹铁道》2.0版本上线，全新星球引爆玩家热情',
    pub_date: '2024-2-29 11:00',
    state: '已发布',
    cate_name: '网络游戏'
  },
  {
    cate_id: 5980,
    title: '游泳世锦赛中国跳水队包揽全部金牌，创造历史最佳战绩',
    pub_date: '2024-2-14 18:40',
    state: '已发布',
    cate_name: '体育新闻'
  },
  {
    cate_id: 5981,
    title: '中国自主研发6G技术取得重大突破，下载速度达1Tbps',
    pub_date: '2025-6-30 15:10',
    state: '未发布',
    cate_name: '科技新闻'
  },
  {
    cate_id: 5982,
    title: '《刀塔2》TI13国际邀请赛，中国战队强势回归',
    pub_date: '2025-9-15 22:30',
    state: '未发布',
    cate_name: '电子竞技'
  },
  {
    cate_id: 5983,
    title: '王心凌"爱你20年"纪念演唱会，经典歌曲唤起青春回忆',
    pub_date: '2024-4-12 20:50',
    state: '已发布',
    cate_name: '音乐娱乐'
  },
  {
  cate_id: 5984,
  title: '中国女排世联赛豪取五连胜，年轻阵容表现亮眼',
  pub_date: '2024-6-08 17:30',
  state: '已发布',
  cate_name: '体育新闻'
},
{
  cate_id: 5985,
  title: '国产AI芯片发布，算力提升三倍功耗降低40%',
  pub_date: '2024-9-12 09:20',
  state: '未发布',
  cate_name: '科技新闻'
},
{
  cate_id: 5986,
  title: '《CS2》亚洲冠军杯落幕，中国战队夺冠',
  pub_date: '2025-3-18 20:10',
  state: '已发布',
  cate_name: '电子竞技'
},
{
  cate_id: 5987,
  title: '周杰伦新专辑发布，融合国风与电子音乐',
  pub_date: '2024-10-01 12:00',
  state: '未发布',
  cate_name: '音乐娱乐'
},
{
  cate_id: 5988,
  title: '《流浪地球3》开机，刘慈欣再度担任监制',
  pub_date: '2025-1-05 14:45',
  state: '已发布',
  cate_name: '影视资讯'
},
{
  cate_id: 5989,
  title: '《原神》全新区域开放，玩家探索热情高涨',
  pub_date: '2024-11-22 16:35',
  state: '已发布',
  cate_name: '网络游戏'
},
{
  cate_id: 5990,
  title: '马拉松世锦赛中国选手刷新亚洲纪录',
  pub_date: '2025-4-02 08:50',
  state: '未发布',
  cate_name: '体育新闻'
},
{
  cate_id: 5991,
  title: '我国成功发射新一代遥感卫星，提升灾害监测能力',
  pub_date: '2024-12-19 07:40',
  state: '已发布',
  cate_name: '科技新闻'
},
{
  cate_id: 5992,
  title: '《王者荣耀》全球邀请赛奖金池突破千万美元',
  pub_date: '2025-7-14 21:25',
  state: '未发布',
  cate_name: '电子竞技'
},
{
  cate_id: 5993,
  title: '张学友巡回演唱会加场，门票秒售罄',
  pub_date: '2024-8-03 19:15',
  state: '已发布',
  cate_name: '音乐娱乐'
}
]
/*
  cate_id:5961,
  title:'震撼！中国男足晋级世界杯',
  pub_date:'2022-11-11 14:53',
  state:'已发布',
  cate_name:'体育新闻'
*/

/*
const defaultForm ={
  title:'', //标题
  cate_id:'', //分类id
  cover_img:'', //封面图片 file对象
  content:'', //content 内容
  state:'' //状态
}
*/

//获取文章列表接口
export const getArticleListService =()=>{
return Promise.resolve({
    code: 0,
    data: articleList
  })
}

//添加文章接口
// 新增文章
export function addArticle(newArticle) {
  // 自增 cate_id
  const maxCateId = articleList.length
    ? Math.max(...articleList.map(item => item.cate_id))
    : 5960 // 默认起始 id
  const cate_id = maxCateId + 1
  console.log('newArticle.value',newArticle.value);
  // 拼接完整数据
  const articleToAdd = {
    cate_id,
    title: newArticle.title ,
    cate_name: newArticle.cate_name ,
    state: newArticle.state ,
    pub_date: getNowTime()
  }

  articleList.push(articleToAdd)
  console.log('articleList',articleList);
  return Promise.resolve({
    code: 0,
    msg: '新增成功',
    data: articleToAdd
  })
}

//删除文章接口
export function deletArticle(article){
 return new Promise((resolve,reject)=>{
  const index = articleList.findIndex(item => item.cate_id === article.cate_id)
  if(index === -1){
    reject({ code: 1, message: '删除失败' })
  }
  else{
    articleList.splice(index, 1)
    resolve({ code: 0 })
  }
 })
}

//设置当前时间
function getNowTime() {
  const now = new Date()

  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')

  return `${year}-${month}-${day} ${hours}:${minutes}`
}

//编辑文章接口
export function editArticle(article){
  return new Promise((resolve,reject)=>{
    const index = articleList.findIndex(item => item.id === article.id)
    if(index === -1){
      reject({code:1,message:'编辑失败'})
    }else{
      articleList[index] = {
        ...articleList[index],
        ...article,
      }
      resolve({
      code: 0,
      msg: "更新成功",
      data:channelList
    })
    }
  })
}