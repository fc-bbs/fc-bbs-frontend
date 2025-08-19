<template>
	<!-- 首页/搜索页 -->
	<!-- <view class="search-page"> -->
		<view class="search">
			<!-- 小程序导航栏 -->
			<!-- #ifdef MP-WEIXIN -->
			<u-navbar placeholder
			 ref="navbar"
			:safeAreaInsetTop="true"
			>
				<view slot="left" class="" @click="goBackHome()">
					<u-icon name="arrow-left" size="20"></u-icon>
				</view>
				<view slot="center" class="nav-center">
					搜索
				</view>
			</u-navbar>
			<!-- #endif -->
			<view class="searchPart-top">
				<view class="mt-25 haveSearch-part">
					<!-- <view class="haveSearch" v-if="false">
						
						<view class="ml-16">
							<u-icon name="search" font-weight="20" color: #b0b2b2 size="26"></u-icon>
						</view>
						<view class="haveSearch-part-font">
							搜搜看
						</view>
					</view> -->
					<view class="" style="width: 90%;" @click="clickSearchInput()">
						<!-- <u--input
						    placeholder="dwdw"
						    border="surround"
						    v-model="searchText"
						    @change="change"
						  ></u--input> -->
						  <u--input
						  	    placeholder="搜搜看"
								placeholderStyle="letter-spacing: 2rpx;color: #aeaeae"
						  	    prefixIcon="search"
								v-model="searchText"
								shape="circle"
								confirm-type="search"
								clearable="true"
								@blur="searchBytext()"
						  	    prefixIconStyle="font-size: 22px;color: #aeaeae"
						  	></u--input>
					</view>
				</view>
				<!-- 标签区域 -->
				<view class="search-categoryPart">
					<view class="general-category-list" v-for="(subCategoryList,generalCategory ) in categoryList" :key="generalCategory">
						<view class="general-category-list-content">
							<view class="fontStyle">
								•
							</view>
							{{generalCategory}} 
						</view>
						<view class="u-scrollStyle" style="">
							<u-scroll-list>
								<view class="sub-category-list" >
									<view class="sub-category-list-content" v-for="(subCategoryList,index) in subCategoryList" :key="index" >
										<view class="sub-category-list-content-r" :style="{width: (subCategoryList.length * 26) + 'rpx'}" @click="chooseSubCategory(subCategoryList)" v-if="subCategory!=subCategoryList">
										    {{subCategoryList}}
										</view>
					
										<view class="sub-category-list-content-l" :style="{width: (subCategoryList.length * 26) + 'rpx'}" v-if="subCategory==subCategoryList">
											{{subCategoryList}}
										</view>
									</view>
								</view>	
							</u-scroll-list>
						</view>
					</view>
				</view>
			</view>
			
			<view class="postMessageList-part" v-if="postMessageList.length!=0">
				<view class="mt-40 mb-40" v-for="(item, index) in postMessageList" :key="index">
					<info-list :item="item"  :key="index" :index="index"
						@mark="handleMark" @follow="handleFollow">
					</info-list>
				</view>
			</view>
			<view class="loadmore-part">
				<view class="" style="font-size: 28rpx;color:#7f7f7f;" v-if="postMessageList.length==0&&(subCategory!=''||searchFlag)">
					本话题暂无帖子，抢沙发~
				</view>
				<view class="" style="font-size: 28rpx;color:#7f7f7f;" v-if="postMessageList.length==0&&!searchFlag&&subCategory==''">
					选择你感兴趣的话题吧！
				</view>
				<view class="mb-40" v-if="subCategory!=''&&postMessageList.length!=0">
					<u-loadmore :status="loadStatus[tabIndex]"></u-loadmore>
				</view>
			</view>
			<!-- 回到顶部 -->
			<view class="go-top" @click="goTop" v-if="ScrollToTop">
				<u-icon color="#7f7f7f" name="arrow-up" size="24"></u-icon>
			</view>
		</view>
		<!-- <view class="postMessageList-empty-part" v-if="postMessageList.length==0">
			大大大王
		</view> -->
	<!-- </view> -->
	
</template>

<script>

	import InfoList from "@/pages/home/cpns/info-list.vue"


	export default {
		components: {
			InfoList,

		},
		data() {
			return {
				type: '', // user:用户 news:动态 topic:话题
				keyword: '',
				records: '',
				list: [],
				searchText:'',
				searchFlag:false,
				categoryList:'',
				subCategory:'',
				postMessageList: [],
				pageNum:1,
				ScrollToTop:false,
				// 加载更多 // loadmore/ loading / nomore
				loadStatus: 'loadmore',
			}
		},
		// 监听原生标题栏按钮点击事件
		onNavigationBarButtonTap(e) {
			if (e.index == 0) {
				this.search()
			}
		},
		// 监听原生标题栏搜索输入框输入内容变化事件
		onNavigationBarSearchInputChanged(e) {
			this.keyword = e.text
		},
		// 监听原生标题栏搜索输入框搜索事件，用户点击软键盘上的“搜索”按钮时触发
		onNavigationBarSearchInputConfirmed() {
			this.search()
		},
		onLoad(e) {
			this.getCategoryList();
			// this.findLatestPostMessageByPage();
			this.type = e.type
			// #ifdef APP-PLUS
			this.editNavPlaceholder()
			// #endif
		},
		onReachBottom() {
			this.nextPage();
		},
		onPageScroll(event) {
		    // 获取滚动的距离
		    const scrollTop = event.scrollTop;
		    const navbarInstance = this.$refs.navbar;
		    // 根据滚动距离动态改变颜色
		    if (scrollTop > 30) {
		      // 滚动超过100时改变为其他颜色
				if (navbarInstance && navbarInstance.changeColors) {
		            navbarInstance.changeColors();
		          }
			  // console.log("dwadawda")
		    } else {
		      // 滚动未超过100时保持透明
		      if (navbarInstance && navbarInstance.changeColors) {
		          navbarInstance.recoverColors();
		        }
		    }
			if(scrollTop > 100){
				this.ScrollToTop=true
			}else{
				this.ScrollToTop=false
			}
		  },
		methods: {
			searchBytext(){
				var that=this;
				console.log("失去聚焦触发")
				if(that.searchText.length>0){
					that.postMessageList = [];
					that.pageNum=1;
					this.findPostMessageBySubcategoryOrBySearchTextByPage();
					console.log("搜索")
					that.searchFlag=true;
					
				}else{
					that.searchFlag=false;
				}
				
				
			},
			// 回到顶部
			goTop() {
				uni.pageScrollTo({
					scrollTop:0,   // 滚动到页面的目标位置  这个是滚动到顶部, 0 
					duration:300  // 滚动动画的时长
				})
			
				// const index = this.tabIndex
				// console.log(1)
				// // 解决view层不同步的问题
				// this.scrollTops.splice(index, 1, this.scrollTop[index])
				// this.$nextTick(function() {
				// 	this.scrollTops.splice(index, 1, 0)
				// 	this.scrollTop.splice(index, 1, 0)
				// })
			},
			nextPage() {
				
				if (this.loadStatus == 'nomore') {
					return;
				}
				this.pageNum = this.pageNum + 1;
				this.findPostMessageBySubcategoryOrBySearchTextByPage();
			
			},
			// 改变点赞状态
			handleMark(index) {
				var that = this;
				// console.log(1)
				var thumbFlag = that.postMessageList[index].thumbFlag;
			
				this.$u.post('/thumb/updateThumbState', {
					thumbState:thumbFlag,
					postMessageId:that.postMessageList[index].id,
					
				}).then(res => {
					var newThumbFlag  = res.data;
					that.postMessageList[index].thumbFlag = newThumbFlag;
					if(newThumbFlag==true){
						that.postMessageList[index].thumbNumber=that.postMessageList[index].thumbNumber+1;
					}else{
						that.postMessageList[index].thumbNumber=that.postMessageList[index].thumbNumber-1;
					}
				});
			},
			findPostMessageBySubcategoryOrBySearchTextByPage(){
				// console.log(subCategory)
				var that = this;
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				var queryParam = {
					pageSize: 5,
					pageNum: that.pageNum,
					subCategoryName:that.subCategory,
					searchText:that.searchText
				};
				that.loadStatus = 'loading';
				this.$u.get('/postMessage/findPostMessageBySubcategoryOrBySearchTextByPage', queryParam).then(res => {
					
					var newPostings =  res.data.content;
					// console.log(newPostings)
					var totalPage = res.data.totalPage;
					// if (that.pullDownRefreshFlag) {
					// 	that.pullDownRefreshFlag = false;
					// 	uni.stopPullDownRefresh();
					// }
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldPostings = that.postMessageList;
					for (var i = 0; i < newPostings.length; i++) {
						var flag = true;
						for (var j = 0; j < oldPostings.length; j++) {
							if (newPostings[i].id == oldPostings[j].id) {
								flag = false;
								break;
							}
						}
						if (flag) {
							oldPostings.push(newPostings[i]);
						}
					}
					that.noDataFlag = oldPostings.length == 0;
					// console.log(that.oldPostings)
				});
				
			},
			findLatestPostMessageByPage(){
				var that = this;
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				var queryParam = {
					pageSize: 5,
					pageNum: that.pageNum,		
				};
				that.loadStatus = 'loading';
				this.$u.get('/postMessage/findLatestPostMessageByPage', queryParam).then(res => {
					
					var newPostings =  res.data.content;
					// console.log(newPostings)
					var totalPage = res.data.totalPage;
					// if (that.pullDownRefreshFlag) {
					// 	that.pullDownRefreshFlag = false;
					// 	uni.stopPullDownRefresh();
					// }
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldPostings = that.postMessageList;
					for (var i = 0; i < newPostings.length; i++) {
						var flag = true;
						for (var j = 0; j < oldPostings.length; j++) {
							if (newPostings[i].id == oldPostings[j].id) {
								flag = false;
								break;
							}
						}
						if (flag) {
							oldPostings.push(newPostings[i]);
						}
					}
					that.noDataFlag = oldPostings.length == 0;
					// console.log(that.oldPostings)
				});
				
			},
			chooseSubCategory(value){
				this.pageNum=1;
				this.subCategory = value;
				this.searchText = '';
				this.findPostMessageBySubcategoryOrBySearchTextByPage();
			},
			
			goBackHome(){
				// uni.reLaunch({
				//     url: "../home/home"
				//   });
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
			},
			getCategoryList(){
				var that = this;
				this.$u.get('/postMessage/findCategory').then(res => {
					that.categoryList = res.data.category;
					
				});
			},
			// 搜索
			search() {
				// 数据校验
				if (this.keyword === '') {
					return this.$refs.uToast.show({
						type: 'error',
						message: '请输入搜索内容'
					})
				}
				// 收起键盘
				uni.hideKeyboard()
				// 加载中
				uni.showLoading({
					title: '加载中',
				})
			
			},
			// 删除记录
			delRecord(type, index = 0) {
				if (type === 'all') return this.records = []
				else return this.records.splice(index, 1)
			},
			// 编辑状态
			editState(index) {
				this.records[index].edit = this.records[index].edit ? !this.records[index].edit : true
			},
			clickSearchInput(){
				this.subCategory = '';
			},
			// 修改导航栏输入框占位符
			editNavPlaceholder() {
				// 修改原生导航栏：搜索框占位符
				let pageTitle = '请输入内容'
				switch (this.type) {
					case 'user':
						pageTitle = '请输入昵称'
						break
					case 'info':
						pageTitle = '请输入新鲜事'
						break
					case 'topic':
						pageTitle = '请输入话题'
						break
				}
				const currentWebview = this.$mp.page.$getAppWebview() // 获取当前窗口对象实例
				const tn = currentWebview.getStyle().titleNView // 获取原生导航栏
				tn.searchInput.placeholder = pageTitle // 设置占位符
				currentWebview.setStyle({
					titleNView: tn
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	// page{
	// width:100%;
	// height:100%;
	// background-color:red;
	// position: absolute;
	// }
	.search-page{
		background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
		background-size: 100% 100%;
		width:100%;
		height:100%;
		// background-color:#f8f8f8;
		position: absolute;
		padding-bottom: 140rpx;
	}
	.search {
		background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
		background-size: 100% 100%;
		// background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
		// opacity: 0.7;

		// background-color: #fd8008;
		display: flex;
		justify-content: center; 
		flex-direction: column;
		padding-left: 0rpx;
		padding-right: 0rpx;
		// padding-bottom: 140rpx;
		position: absolute;
		width: 100%;
		// height: 100%;
		// 小程序导航栏
		/* #ifdef MP-WEIXIN */
		::v-deep .u-navbar {

			.u-navbar__content {
				margin-right: 180rpx !important; // 胶囊按钮
			}

			// .nav-center {
			// 	width: 100%;
			// 	margin-left: 80rpx; // 返回按钮
			// }
		}

		/* #endif */
		// 回到顶部
		.go-top {
			position: fixed;
			right: 50rpx;
			bottom: 170rpx;
			height: 80rpx;
			width: 80rpx;
			background: #E5E7EB;
			display: flex;
			justify-content: center;
			align-items: center;
			border-radius: 100%;
		}
		.loadmore-part{
			height: 160rpx;
			display: flex;
			align-items: center;
			background-color: white;
			justify-content: center;
		}
		.close-tag {
			position: absolute;
			top: -15rpx;
			right: -5px;
		}
	}
	.postMessageList-part{
		// position: absolute;
		// margin-bottom: 140rpx;
		background-color: white;
		// background-color: rebeccapurple;
	}
	.postMessageList-empty-part{
		background-color: white;
		width: 100%;
		height: 100%;
	}
	.nav-center{
		font-size: 38rpx;
		font-weight: 500;
		// width: 90%;
		height: 100%;
		// background-color: blue;
		display: flex;
		align-items: center;
		position: relative;
	}
	.searchPart-top{
		// position: fixed;
		// top: 40px; /* 顶部偏移量为导航栏的高度 */
		// z-index: 999; /* 确保在顶部 */
		width: 100%;
		// height: 100%;
		background-color: white;
		border-top-left-radius: 30rpx;
		border-top-right-radius: 30rpx;
		margin-top: 20rpx;
		.haveSearch-part{
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.haveSearch{
			width: 90%;
			height: 60rpx;
			border-radius: 26rpx;
			background-color: #f8f8f8;
			display: flex;
			// justify-content: center;
			align-items: center;
		}
		.haveSearch-part-font{
			color: #9c9c9c;
			font-size: 28rpx;
			margin-left: 16rpx;
			font-weight: 400;
			letter-spacing: 2rpx;
		}
	}
	.general-category-list{
		margin-bottom: 12rpx;
		// background-color: #d8fcff;
	}
	.general-category-list-content{
		display: flex;
		color: #000000;
		font-size: 30rpx;
		font-weight: 500;
		letter-spacing: 2rpx;
		// background-color: #b3c1d3;
		align-items: center;
		.fontStyle{
			font-size: 30rpx;
			font-weight: 600;
			// background-color: #b3c1d3;
			margin-right: 6rpx;
		}
	}
	.u-scrollStyle{
		// background-color: #3567cf;
		display: block;
		// width: 1000rpx;
		// width: 100%;
		.sub-category-list {
		  // display: inline-flex; /* 或者使用 display: inline-block; */
		  // background-color: yellow;
		  display: flex;
		  // width: 100%;
		  // width: auto;
		  // width: 800rpx;
		  // flex-wrap: wrap; /* 如果希望内容超过一行时自动换行 */
		  // 其他样式...
		  .sub-category-list-content {
		    
		 //    border: 1rpx solid;
			// border-image: linear-gradient(to right, #ff8a00, #e52e71); /* 渐变色的起始和结束颜色 */
			// border-image-slice: 1; /* 控制渐变色的平铺方式，1表示平铺整个边框 */
			font-size: 24rpx;
			font-weight: 200;
			border-radius: 30rpx;
			margin: 8rpx;
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			padding-left: 6rpx;
			padding-right: 6rpx;
			// background: linear-gradient(to right, #aafff8, #f0b6dd);
			background:linear-gradient(to right,#d8fcff,#e3f7ff,#f2f1ff,#fbedfd);
			.sub-category-list-content-r{
				color: #bcc2d2;
				// padding-top: 10rpx;
				// padding-bottom: 10rpx;
				// padding-left: 14rpx;
				// padding-right: 14rpx;
				border-radius: 30rpx;
				// width: 180rpx;
				background-color: white;
				
				height: 80%;
				// width: 80%;
				display: flex;
				padding-left: 10rpx;
				padding-right: 10rpx;
				justify-content: center;
				align-items: center;
				// background-color: greenyellow;
				// background-color: #3567cf;
				// width: 100%;
			}
			.sub-category-list-content-l{
				color: #b3c1d3;
				border-radius: 30rpx;
				display: flex;
				padding-left: 10rpx;
				padding-right: 10rpx;
				justify-content: center;
				align-items: center;
				// border-radius: 10rpx;
				// width: 25%;
				// width: 100%;
				// background: linear-gradient(to right, #5c58e0, #3b25cf)
			}
		  }
		}
	}
	.search-categoryPart{
		background-color: white;
		// background-color: blue;
		// background-color: #d841c7;
		padding-left: 40rpx;
		padding-right: 40rpx;
		margin-top: 24rpx;
	}
</style>
