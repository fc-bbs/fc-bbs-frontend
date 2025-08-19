<template>
	
	<!-- 首页/详情页 -->
	<!-- h5 滚动穿透不需要处理，wx、app 需要 使用 page-meta 组件配合阻止滚动穿透 -->
	<!-- <page-meta :page-style="'overflow:'+(showShare?'hidden':'visible')"></page-meta> -->
	<view class="detail-page">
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
				帖子详情
			</view>
		</u-navbar>
		<!-- #endif -->
		<u-action-sheet @close="closePopUp()" @select="selectClick"
			:closeOnClickOverlay="true" :closeOnClickAction="true" 
			:actions="moreList" :title="title" :show="MoreShow">
		</u-action-sheet>
		<!-- 标签 -->
		<view class="detail">
			<view class="detail-info" style="" >
				<view style="">
					<view class="top-part flex flex-row justify-between items-center" @click="goSomeoneDetail(postMessage.userId)">
						<!-- 头像 -->
						<view class="mb-20 mt-10 ml-10 flex flex-row justify-center items-center">
							<image class="img-header mr-10" :src="getUserAvatar()" mode="aspectFill" lazy-load
								></image>
							<view class="">
								<view class="ml-10 user-nick-name">
									{{postMessage.userNickName}}
								</view>						
							</view>
						</view>
						<view class="postMessage-time text-18 ">
						{{getTime(postMessage.postTime)}}
						</view>
					</view>		
				</view>		
						
				<view class="postTextContentStyle"  @longpress='copyPostMessageText(postMessage.postTextContent)'>
					<view class="postTextContentPart">
						{{postMessage.postTextContent}}
					</view>
					
				</view>
				<view class="imagePart" v-if="postMessage.postImageUrl">
					<!-- 图片 -->
					<!-- <u-image class="w-full rounded-20" :src="postMessage.postImageUrl" mode="widthFix" lazy-load></u-image> -->
					<view class="imageSubPart"
						v-for="(imageUrl, imageIndex) in imageUrls" 
						v-if="imageUrl.trim()"
						:key="imageIndex" 
						:style="{ width: calculateImageSubPartWidth(imageUrls.length)}">
							<!-- 使用 u-image 组件展示每个图片链接 -->
							<view class="" style="margin-bottom: 7rpx;" v-if="imageCount==1">
								<u-image
								
									class="postImage"
									:lazy-load="true"
									width="650rpx"
									height="650rpx"
									:src="imageUrl"
									:key="imageIndex"
									@click="handlePreview(imageIndex)"
									radius="6"
									
								></u-image>
							</view>
							<view class="" style="margin-bottom: 7rpx;" v-if="imageCount==2">
								<u-image
									class="postImage"
									:lazy-load="true"
									width="320rpx"
									height="320rpx"
									:src="imageUrl"
									:key="imageIndex"
									@click="handlePreview(imageIndex)"
									radius="5"
									
								></u-image>
							</view>
							<view class="" style="margin-bottom: 7rpx;" v-if="imageCount>=3">
								<u-image
									class="postImage"
									:lazy-load="true"
									width="210rpx"
									height="210rpx"
									:src="imageUrl"
									:key="imageIndex"
									@click="handlePreview(imageIndex)"
									radius="2"
									
								></u-image>
							</view>
								
					</view>
						
				</view>
				<view class=" flex flex-row justify-start items-center mb-20" style="width: 50%;">
					<!-- <view class="category-name ml-30">
						<text class="">{{postMessage.subCategoryName}}</text>
					</view> -->
					<view class="sub-category">
						<view class="sub-category-content" :style="{width: (subCategoryNameLength * 24) + 'rpx'}">
						    {{postMessage.subCategoryName}}
						</view>
					</view>
				</view>
				<view class="thumbAndComment mb-40 flex flex-row justify-center items-center text-gray-500">
					<view class="have-talk " @click="commentToPostMessage()">
						说句悄悄话吧...
					</view>
					<view class="flex flex-row justify-end items-center " style="width: 100%;">
						<view class="flex flex-row justify-center items-center mr-20"
						 @click.stop="giveMobile(postMessage)" 
						 v-if="postMessage.mobileFlag==true">
							<!-- <u-icon name="thumb-up" size="26" v-if="postMessage.thumbFlag==false"></u-icon>
							<u-icon name="thumb-up-fill" size="26" v-if="postMessage.thumbFlag==true"></u-icon> -->
							<image class="thumbAndCommentSvg " :src="getMobileSvg()"  lazy-load
								></image>
							联系
						</view>
						<view class="flex  flex-row justify-center items-center mr-20" @click="updateThumb(postMessage.thumbFlag)">
							<image class="thumbAndCommentSvg mr-10" :src="getThumbActiveSvg()"  lazy-load
							v-if="postMessage.thumbFlag==true"></image>
							<image class="thumbAndCommentSvg mr-10" :src="getThumbSvg()"  lazy-load
							v-if="postMessage.thumbFlag==false"></image>
							<!-- <view class="iconfont mr-10 text-36" :class="[handleIcon('smile',postMessage.thumbFlag)]"></view> -->
							{{postMessage.thumbNumber}}
						</view>
						<view class="flex flex-row justify-center items-center mr-20" @click="updateFavorites(postMessage.favoritesFlag)">
							<image class="thumbAndCommentSvg mr-10" :src="getFavoritesActiveSvg()"  lazy-load
								v-if="postMessage.favoritesFlag==true"></image>
							<image class="thumbAndCommentSvg mr-10" :src="getFavoritesSvg()"  lazy-load
								v-if="postMessage.favoritesFlag==false"></image>
							<!-- <view class="iconfont mr-10 text-36" :class="[handleIcon('smile',postMessage.thumbFlag)]"></view> -->
							{{postMessage.favoritesNumber}}
						</view>
						<view class="flex flex-row justify-center items-center mr-30" >
							<image class="thumbAndCommentSvg mr-10" :src="getCommentSvg()"  lazy-load
							></image>
							{{postMessage.commentNumber}}
						</view>
						<!-- <view class="flex flex-row justify-center items-center" @click="handleShare()">
							<view class="iconfont iconfenxiang mr-10 text-36"></view> -->
							<!-- {{postMessage.shareNum}} -->
						<!-- </view> -->
					</view>
				</view>
						
			</view>
			<u-popup :round="20" :show="popCommentPartShow" @close="close" :customStyle="{bottom:bostyle+'rpx'}">
			        <view style="height: 150rpx;">
						
						<view class="flex " style="height: 100rpx;">
							<view class="" style="width: 85%;">
								<u-textarea v-if="showComment" :focus="true" :adjustPosition="false"
									 @focus="bOnFocus()" v-model="commentContent" 
									:showConfirmBar="false"
									maxlength='200' height="50rpx" placeholder="你想说..." :selectionStart="commentContent.length"
									:selectionEnd="commentContent.length"
									confirmType="发送" @confirm="submit">
								</u-textarea>
							</view>
							<view class="flex items-center justify-center" style="width: 15%;height: 50rpx;padding: 9rpx;">
								<view class="submitStyle" @click="submit" style="">
									发送
								</view>
								
							</view>
						</view>
						
						<view class="" style="width: 100%;" :style="{height:100+(oldLineCount-1)*70+'rpx'}">
							
						</view>
				   </view>
			</u-popup>
			
			<u-gap height="20" bgColor="#F9FAFB"></u-gap>
			<view class="bottom-part" style="">
				<view class="p-20 text-30 font-bold">
					最新评论
				</view>
				<!-- 评论列表 -->
				<view class="comment" v-for="(comment,index) in commentList " :key="index" @longpress="longPress(index)" @touchend="touchend()" @click="goDetailComment(comment.id)">
					<!-- 头像 -->
					<view class="bg-white "  >
						<view class="comment-text text-24">
							{{comment.content}}
						</view>
						<view class="flex flex-row items-center mt-20">
							<image class="rounded-full mr-20" :src="comment.userAvatarUrl" mode="aspectFill" @click.stop="goSomeoneDetail(comment.userId)"
								style="width: 50rpx;height: 50rpx;"></image>
							<view class="text-28  text-black userNickNameStyle" @click.stop="goSomeoneDetail(comment.userId)">
								{{comment.userNickName}}
							</view>
							<view class="text-gray-500 ml-10">
								{{getTime(comment.publishTime)}}
							</view>
							<view class="ml-30" style="" @click.stop="commentToComment(comment.id)">
								回复
							</view>
						</view>
						
						<view class="mt-30">
							<view class="firstSubComment flex items-center" v-if="comment.subCommentUserNickName">
								<view class="subCommentUserNickNameStyle" style="">
									{{comment.subCommentUserNickName}}
								</view>
								
								<view class="flex flex-row  items-center justify-center" style="font-size: 24rpx;font-weight: 500;height: 100%;color: #909190;">
									<text>：</text>
								</view>
								<view class="subCommentContentStyle">
									{{comment.subCommentContent}}
								</view>
								
							</view>
							<view class="flex justify-between text-24" >
								<view class="comment-replay  flex items-center " v-if="comment.subCommentNumber>0">
									查看全部{{comment.subCommentNumber}}条回复<text class="iconfont iconqianjin"></text>
								</view>
								<!-- <view class="comment-replay  flex items-center" v-if="comment.subCommentNumber==0">

								</view>
								<view class="text-gray CommentIcon">
									<view class="iconfont iconliaotian mr-10 text-36"></view>
								</view> -->
							</view>
						</view>
					</view>
				</view>
				<u-loadmore :status="loadStatus" />
			</view>
			
			<!-- 分享功能 -->
			<!-- <popup-share :show.sync="showShare"></popup-share> -->
			<!-- 底部操作栏 -->
	
		</view>
	</view>
	
</template>

<script>

	import InfoList from "@/pages/home/cpns/info-list.vue"
	export default {
		components: {
			InfoList,
		},
		data() {
			return {
				currentUser:[],
				showComment: false, // 评论
				commentList:[],
				imageUrls:[],
				commentContent:'',
				postMessageId:'',
				postMessage:{},
				commentId:'',
				bostyle:'',
				
				boHeight:100,
				subCategoryNameLength:0,
				// showShare: false, // 分享
				info: {},
				pageNum:1,
				loadStatus: 'loadmore',
				noDataFlag: false,
				imageCount:0,
				commentType:'0',
				//2.18新增变量
				title:'操作',
				MoreShow: false,
				moreList: [{
							choiceIndex:0,
							name: '复制',
							fontSize:'20'
						},{
							choiceIndex:1,
							name: '删除',
							fontSize:'20'
						}
					],
				islongPress:false,//长按记录变量
				commentIndex:'',
				deleteCommentId:'',
				popCommentPartShow:false,
			}
		},
		onLoad(option) {
			// option.data && this.init(JSON.parse(option.data));
	
			this.postMessageId = option.postMessageId
			this.findComment();
			this.findPostMessageById();
			this.findUserById();
			// console.log("onload")
			// console.log(JSON.parse(e.data))
		},
		
		onPageScroll(event) {
		    // 获取滚动的距离
		    const scrollTop = event.scrollTop;
		    const navbarInstance = this.$refs.navbar;
		    // 根据滚动距离动态改变颜色
		    if (scrollTop > 10) {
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
		},
		onReachBottom() {
			// console.log("触底")
			this.nextPage();
		},
		methods: {
			nextPage() {
				if (this.loadStatus == 'nomore') {
					return;
				}
				this.pageNum = this.pageNum + 1;
				this.findComment();
			},
			findUserById(){
				var that = this;
				
				that.$u.get("/user/findUserById").then(res=>{
					
					that.currentUser=res.data
				})
			},
			commentToPostMessage(){
				var that=this;
				// this.showCommentClick();
				
				this.showComment=false
				this.popCommentPartShow=true
				setTimeout(()=>{
				
				this.showComment=true;
				
				},0);
				// uni.onKeyboardHeightChange((res) => {
				//         console.log(res.height);
				// 		this.bostyle=res.height
				//         //转化为rpx
				//         // this.KeyHight = res.height;
				//       });
				wx.onKeyboardHeightChange(function(res) {
					that.bostyle=2*res.height-30
					console.log('键盘高度：', res.height);
				  // 在这里可以根据键盘高度来动态调整页面布局
				});
				this.commentType = '0';//把状态改成'0'，1是回复评论，0是回复帖子
				
			},
			bOnFocus(){
				var that=this;
				
			},
			close() {
				this.showComment=false
				this.popCommentPartShow=false
				
			},
			notShowCom(){
				// console.log(1)
				this.showComment=false
			},
			goSomeoneDetail(userId){
				this.$u.route('/pages/mine/other?userId='+userId)
			},
			goDetailComment(commentId){
				// console.log(1)
			    this.$u.route('pages/home/detail-comment?commentId='+commentId)
			   },
			goBackHome(){
				const pages = getCurrentPages();
				if (pages.length === 2) {
					uni.navigateBack({
						delta: 1
					});
				} else if (pages.length === 1) {
					uni.switchTab({
						url: '/pages/home/home',
					})
				} else {
					uni.navigateBack({
						delta: 1
					});
				}
				
				
				
				// uni.navigateBack({
				//     delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				//   });
			},
			refreshData() {
				this.pageNum = 1;
				this.loadStatus = 'loading';
				this.findComment()
			},
			findPostMessageById(){
				var that = this;			
				var queryParam = {
							
					postMessageId: that.postMessageId,
				};				
				this.$u.get('/postMessage/findPostMessageById', queryParam).then(res => {
					that.postMessage = res.data;
					that.subCategoryNameLength=that.postMessage.subCategoryName.length;
					if(that.postMessage.postImageUrl==null){
						that.imageUrls=[""];
						that.imageCount =1;
						// that.imageUrls = that.postMessage.postImageUrl.split(',');
						// that.imageCount = that.imageUrls.length
					}else{
						that.imageUrls = that.postMessage.postImageUrl.split(',');
						that.imageCount = that.imageUrls.length
					}
				
					
					// console.log(that.postMessage);
				});
			},
			findComment(){
				var that = this;
			
				if (that.pageNum == 1) {
					that.commentList = [];
				}
				var queryParam = {
					pageSize: 10,
					pageNum: that.pageNum,		
					postMessageId: that.postMessageId,
				};
				
				this.$u.get('/postMessage/findCommentByPage', queryParam).then(res => {
				
					var newComments =  res.data.content;
					var totalPage = res.data.totalPage;
					// if (that.pullDownRefreshFlag) {
					// 	that.pullDownRefreshFlag = false;
					// 	uni.stopPullDownRefresh();
					// }
					if (newComments.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldComments = that.commentList;
					for (var i = 0; i < newComments.length; i++) {
						var flag = true;
						for (var j = 0; j < oldComments.length; j++) {
							if (newComments[i].id == oldComments[j].id) {
								flag = false;
								break;
							}
						}
						if (flag) {
							oldComments.push(newComments[i]);
						}
					}
					console.log(that.commentList);
					that.noDataFlag = oldComments.length == 0;
				});
			},
			getFavoritesActiveSvg(){
				return '/static/img/icon/favorites-active.svg';
			},
			getFavoritesSvg(){
				return '/static/img/icon/favorites.svg';
			},
			updateFavorites(favoritesFlag){
				var that = this;
				var favoritesFlag = favoritesFlag;
							
				this.$u.post('/postMessage/updateFavoritesState', {
					favoritesState:favoritesFlag,
					postMessageId:that.postMessage.id,
					
				}).then(res => {
					var newfavoritesFlag  = res.data;
					that.postMessage.favoritesFlag = newfavoritesFlag;
					if(newfavoritesFlag==true){
						that.postMessage.favoritesNumber=that.postMessage.favoritesNumber+1;
					}else{
						that.postMessage.favoritesNumber=that.postMessage.favoritesNumber-1;
					}
				});
			},
			//获取点赞、回复图标 1.31
			getCommentSvg(){
				return '/static/img/icon/comment.svg';
			},
			getSubscribeActiveSvg(){
				return '/static/img/icon/subscribe-active.svg';
			},
			getSubscribeSvg(){
				return '/static/img/icon/subscribe.svg';
			},
			getThumbActiveSvg(){
				return '/static/img/icon/thumb-active.svg';
			},
			getThumbSvg(){
				return '/static/img/icon/thumb.svg';
			},
			getMobileSvg(){
				return '/static/img/icon/mobile.svg';
			},
			// 表情
			updateThumb() {
				var that = this;
				var thumbFlag = that.postMessage.thumbFlag;
			
				this.$u.post('/thumb/updateThumbState', {
					thumbState:thumbFlag,
					postMessageId:that.postMessage.id,
					
				}).then(res => {
					var newThumbFlag  = res.data;
					that.postMessage.thumbFlag = newThumbFlag;
					if(newThumbFlag==true){
						that.postMessage.thumbNumber=that.postMessage.thumbNumber+1;
					}else{
						that.postMessage.thumbNumber=that.postMessage.thumbNumber-1;
					}
				});
			},
			
			getUserAvatar() {
				return this.postMessage.userAvatarUrl ? this.postMessage.userAvatarUrl : '/static/img/icon/pig.svg';
			},
			getTime(data){
				return this.sumAge(data);
			},
			sumAge(data){
				if (!data) {
						return '';  // 或者您希望的默认值
					}
				let dateBegin = new Date(data.replace(/-/g, "/"));
				
				let dateEnd = new Date();//获取当前时间
				let dateDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数
				let dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000));//计算出相差天数
				let leave1=dateDiff%(24*3600*1000)    //计算天数后剩余的毫秒数
				let hours=Math.floor(leave1/(3600*1000))//计算出小时数
				//计算相差分钟数
				let leave2=leave1%(3600*1000)    //计算小时数后剩余的毫秒数
				let minutes=Math.floor(leave2/(60*1000))//计算相差分钟数
				//计算相差秒数
				let leave3=leave2%(60*1000)      //计算分钟数后剩余的毫秒数
				let seconds=Math.round(leave3/1000)
				
				//1.8日修改，增加时间判断。
				if(dayDiff>=1){
					return dayDiff+"天前";
				}
				else if(hours>=1){
					return hours+"小时前";
				}
				else{
					return minutes+"分钟前";
				}
				
			},
			
			handleFollow(item) {
				this.info.isFollow = item.value
				const title = item.value ? '关注成功' : '取消成功'
				uni.showToast({
					title,
					icon: 'none',
				})
			},
			// 预览
			handlePreview(current) {
				uni.previewImage({
					urls: this.imageUrls,
					current
				})
			},
			// 提交评论或者提交回复
			submit() {
				var that = this;
				if(that.commentContent==''||that.commentContent.match(/^\s+$/)){
					uni.showToast({
					    title: '内容不能为空',
					    icon: 'error',
					    duration: 2000
					});
					return;
				}
				uni.showToast({
					icon:'loading',
				    title: '发送中',
				    duration: 5000
				});
				if(that.commentType=='1'){
					this.$u.post('/postMessage/commentToComment', {
						content:that.commentContent,
						commentId:that.commentId,
					
					}).then(res => {
						uni.showToast({
						    title: '评论成功',
						    duration: 1000
						});
						this.popCommentPartShow = false
						this.refreshData();
					});
				}
				else{
					
					this.$u.post('/postMessage/commentPostMessage', {
						content:that.commentContent,
						postMessageId:that.postMessageId,
						
					}).then(res => {
						uni.showToast({
						    title: '评论成功',
						    duration: 1000
						});
						this.popCommentPartShow = false
						this.refreshData();
					});
				}
				that.commentContent=''
				
			},

			commentToComment(commentId){
				var that=this
				this.commentType = '1';//把状态改成'1'，1是回复评论，0是回复帖子
				this.commentId = commentId;
				this.commentContent=''
				this.showComment=false
				this.popCommentPartShow=true
				setTimeout(()=>{
				
				this.showComment=true;
				
				},0);
				wx.onKeyboardHeightChange(function(res) {
					that.bostyle=2*res.height-30
					console.log('键盘高度：', res.height);
				  // 在这里可以根据键盘高度来动态调整页面布局
				});
			},
			
			showCommentClick(){
				
				this.showComment=true
			},
			calculateImageSubPartWidth(imageCount) {
				var that=this;
			        if (imageCount === 1) {
						
			            return '100%';
			        } else if (imageCount === 2) {
						
			            return '50%';
			        } else {
						
			            return '33.33%';
			        }
			},
			
			selectClick(index) {
				// console.log(index)
				var that = this;
				console.log(index);
				if(index.choiceIndex == 0){
					console.log("执行复制");
					that.copyData(that.commentIndex);
				}
				else if(index.choiceIndex == 1){
					console.log("执行删除");
					that.activeDeleteComment(that.commentIndex)
				}
				this.MoreShow=false;
			},
			closePopUp(){
				this.MoreShow=false;
			},
			
			
			
			longPress(index){
				console.log("调用longPress");
				var that = this;
				that.islongPress = true;
				that.MoreShow = true;
				that.commentIndex = index;
			},
			
			touchend(){
				var that = this;
				setTimeout(()=>{
					that.islongPress = false;
				},200)
			},
			
			copyData(index){
				var that = this;
				uni.setClipboardData({
					data: that.commentList[index].content,
					success:function(){
						uni.showToast({
							title:'复制成功',
							icon:'none'
						})
					}
				})
			},
			copyPostMessageText(text){
				var that = this;
				uni.setClipboardData({
					data: text,
					success:function(){
						uni.showToast({
							title:'复制成功',
							icon:'none'
						})
					}
				})
			},
			activeDeleteComment(index){
				var that = this;
				that.MoreShow = true;
				
				var queryParam = {
					commentId:that.commentList[index].id,
				};
				this.$u.get('/postMessage/deleteComment',queryParam).then(res=>{
					that.refreshData();
				})
				
			},
			giveMobile(postMessage){
				var that = this;
				//把联系方式复制到用户剪贴板上
				if(postMessage.mobileFlag){
					var queryParam = {
						postMessageId:postMessage.id,
					};
					this.$u.get('/postMessage/findMobileByPostMessageId',queryParam).then(res => {
						var mobile = res.data;
						
						uni.setClipboardData({
							data: mobile,
							success:function(){
								uni.showToast({
									title:'用户电话已经复制到剪切板',
									icon:'none'
								})
							}
						});
					});
				}
			}
			
			
			
		}
	}
</script>

<style lang="scss" scoped>
	
	// page {
	// 	background-image:url(https://njtechbbs-1323464555.cos.ap-nanjing.myqcloud.com/test%2Fhome-background.jpg);
	// 	background-size: 100% 100%;
	// }
	.detail-info{
		position: relative;
		padding-left: 24rpx;
		padding-right: 24rpx;
		background-color: white;
		border-radius: 20rpx;
		padding-top: 20rpx;

		
	}
	.bottom-input{
		height: 200rpx;
		// background-color: rebeccapurple;
		position: fixed;
		left: 0;
		right: 0;
		// bottom: 594rpx;
	}
	.detail{
		background-color: white;
		position: relative;
		// height: 100%;
		border-radius: 20rpx;
		padding-bottom: 140rpx;

		// flex: 1;
	}
	.detail-page {
		// background-color: blue;
		// display: flex;
		// flex-direction: column;
		// height: calc(100vh - var(--window-top) - var(--window-bottom)); // 视高 - 内容区顶部 - 内容区底部
		// width: 100%;
		background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
		background-size: 100% 100%;
		
		display: flex;
		justify-content: center; 
		flex-direction: column;
		padding-left: 0rpx;
		padding-right: 0rpx;
		// padding-bottom: 140rpx;
		position: relative;
		width: 100%;
		
		// 小程序导航栏
		/* #ifdef MP-WEIXIN */
		::v-deep .u-navbar {
			.iconfont {
				font-size: 48rpx;
				color: $uni-color-green;
			}
		
		
			.u-navbar__content {
				margin-right: 180rpx !important; // 胶囊按钮
			}
		}
		
		/* #endif */
		
		// 回到顶部
		.go-top {
			position: fixed;
			right: 30rpx;
			bottom: 100rpx;
			height: 80rpx;
			width: 80rpx;
			background: #E5E7EB;
			display: flex;
			justify-content: center;
			align-items: center;
			border-radius: 100%;
		}
		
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
	.imagePart {
	    display: flex;
		// background-color: rebeccapurple;
		// height: 700rpx;
	    // background-color: saddlebrown;
		// width: 100%;
	    flex-wrap: wrap;
	    align-items: center; /* 垂直居中 */
		padding-left: 20rpx;
		padding-right: 20rpx;
		margin-bottom: 20rpx;
		// position: relative;
	}
	.submitStyle{
		padding:10rpx 30rpx 10rpx 30rpx;
		border-radius: 20rpx;
		background-color: #6381ff;
		font-weight: 500;
		color: white;
	}
	.imageSubPart {
	    // flex: 0 0 33.33%;
	    // box-sizing: border-box;
	    // background-color: blue;
	    justify-content: center;
		align-items: center;
		display: flex;
	}
	.img-header {
		width: 80rpx;
		height: 80rpx;
		border-radius: 100%;
	}
	.thumbAndCommentSvg{
		width: 45rpx;
		height: 45rpx;
		border-radius: 100%;
		// margin-left: 10rpx;
		// margin-top: 10rpx;
	}
	.thumbAndComment{
		position: relative;
		right: 0rpx;
		bottom: 0rpx;
		width: 100%;
		// background-color: beige;
		height: 50rpx;
	}
	.user-nick-name{
		color: #151615;
		font-size: 30rpx;
		font-weight: bold;
		letter-spacing: 2rpx;
	}
	.postMessage-time{
		// background-color: #19be6b;
		position: relative; /* 使用 absolute 定位 */
		top: 0rpx; /* 顶部距离为 0，即父元素的上边缘 */
		right: 30rpx; /* 左侧距离为 0，即父元素的左边缘 */
		color: #a4a4a4;
	}
	.top-part{
		// background-color: #19be6b;
		// width: 100%;
		position: relative;
		padding-left: 20rpx;
		padding-right: 20rpx;
		
	}
	.postTextContentStyle{
		display: flex;
		// word-wrap: break-word; /* 换行时自动在单词内断开 */
		// display: -webkit-box;
		// -webkit-box-orient: vertical;
		// background-color: blue;
		// justify-content: center;
		margin-bottom: 20rpx;
		// padding-left: 30rpx;
		// padding-right: 28rpx;
		font-size: 32rpx;
		.postTextContentPart{
			line-height: 1.8;
			white-space: pre-line;  /* 允许文本换行 */
			word-wrap: break-word; /* 换行时自动在单词内断开 */
			// background-color: red;
			padding-left: 20rpx;
			padding-right: 20rpx;
			text-align: justify; 
		}
	}
	.bottom-part{
		height: auto;
		padding-left: 54rpx;
		padding-right: 54rpx;
		border-top-left-radius: 20rpx;
		border-top-right-radius: 20rpx;
		box-shadow: 0 0 1upx rgba(0, 0, 0, 0.2);
		// box-shadow: 1rpx 0rpx 0rpx 0rpx rgba(0, 0, 0, 0.08);
		// background-color: blueviolet;
	}
	.have-talk{
		position: relative;
		margin-left: 20rpx;
		width: 40%;
		height: 100%;
		background-color: #f4f4f5;
		display: flex;
		align-items: center;
		border-radius: 40rpx;
		color: #8a8a8b;
		padding-left: 20rpx;
	}
	.category-name{
		color: #a09ea1;
		font-size: 25rpx;
	}
	.userNickNameStyle {
	    width: auto; /* 让宽度自适应内容 */
	    // min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
	    max-width: 60%; /* 设置最大宽度为20% */
	    // background-color: #a09ea1;
	    height: 40%;
	    letter-spacing: 1rpx;
	    font-weight: 200;
	    overflow: hidden; /* 隐藏超出容器的内容 */
	    white-space: nowrap; /* 不换行 */
	    text-overflow: ellipsis; /* 显示省略号 */
		font-size: 28rpx;
		font-weight: 400;
	  }
	.comment-replay{
		margin-top: 20rpx;
		color: #d0d2d2;
		// background-color: blue;
		letter-spacing: 1rpx;
		font-weight: 200;
		width: 80%;
	}
	.comment-text{
		font-size: 32rpx;
		font-weight: 500;
		color: #000000;
		white-space: pre-line;
		text-align: justify; 
	}
	.comment{
		border-top: 1rpx solid #eeeeee;
		padding-top: 20rpx;
		
	}
	// .CommentIcon{
	// 	display: flex;
	// 	width: ;
	// }
	.subCommentUserNickNameStyle{
		color: #909190;
		font-size: 28rpx;
		overflow: hidden; /* 隐藏超出容器的内容 */
		white-space: nowrap; /* 不换行 */
		text-overflow: ellipsis; /* 显示省略号 */
		// background-color: brown;
		width: auto; /* 让宽度自适应内容 */
		// min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
		max-width: 50%; /* 设置最大宽度为20% */
		letter-spacing: 1rpx;
		font-weight: 800;
	}
	.subCommentContentStyle{
		width: 30%;
		// background-color: rebeccapurple;
		color: #a2a2a2;
		font-size: 28rpx;
		font-weight: 200;
		overflow: hidden; /* 隐藏超出容器的内容 */
		white-space: nowrap; /* 不换行 */
		text-overflow: ellipsis; /* 显示省略号 */
		// letter-spacing: 1rpx;
	}
	.sub-category{
	   
	//    border: 1rpx solid;
				// border-image: linear-gradient(to right, #ff8a00, #e52e71); /* 渐变色的起始和结束颜色 */
				// border-image-slice: 1; /* 控制渐变色的平铺方式，1表示平铺整个边框 */
				font-size: 22rpx;
				font-weight: 200;
				border-radius: 30rpx;
				// margin: 8rpx;
				margin-left: 30rpx;
				height: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				padding-left: 6rpx;
				padding-right: 6rpx;
				// background: linear-gradient(to right, #aafff8, #f0b6dd);
				background:linear-gradient(to right,#d8fcff,#e3f7ff,#f2f1ff,#fbedfd);
				.sub-category-content{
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
				
	 }//
</style>
