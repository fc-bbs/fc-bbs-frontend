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
			<view slot="center" class=" nav-center">
				评论详情
			</view>
		</u-navbar>
		<!-- #endif -->
		<u-action-sheet @close="closePopUp()" @select="selectClick"
			:closeOnClickOverlay="true" :closeOnClickAction="true" 
			:actions="moreList" :title="title" :show="MoreShow">
		</u-action-sheet>
		<view class="detail">
			<view class="detail-info">
				<view>
					<view class="top-part flex flex-row justify-between items-center"  @click="goSomeoneDetail(comment.userId)">
						<!-- 头像 -->
						<view class="mb-20 mt-10 ml-10 flex flex-row justify-center items-center">
							<image class="img-header mr-10" :src="getUserAvatar()" mode="aspectFill" lazy-load ></image> 
							<view class="">
								<view class="ml-10 user-nick-name" >
									{{comment.userNickName}}
								</view>						
							</view>
						</view>
						<view class="comment-time text-18 ">
						{{getTime(comment.publishTime)}}

						</view>
					</view>			
				</view>		

				<view class="commentTextContentStyle  text-32" >{{comment.content}}</view>
				<view class="thumbAndComment mb-40 flex flex-row justify-center items-center text-gray-500">
					<view class="have-talk " @click="commentToComment()">
						说句悄悄话吧...
					</view>
					<view class="flex flex-row justify-end items-center" style="width: 40%;">
						<view class="flex flex-row justify-center items-center mr-40">
							<!-- <view class="iconfont iconliaotian mr-10 text-36"></view> -->
							<image class="thumbAndCommentSvg mr-10" :src="getCommentSvg()"  lazy-load
							></image>
							{{comment.subCommentNumber}}
						</view>
					</view>
				</view>
			</view>
			<u-gap height="20" bgColor="#F9FAFB"></u-gap>
			<u-popup :round="20" :show="popCommentPartShow" @close="close" :customStyle="{bottom:bostyle+'rpx'}">
			        <view style="height: 150rpx;">
						
						<view class="flex " style="height: 100rpx;">
							<view class="" style="width: 85%;">
								<u-textarea v-if="showComment" :focus="true" :adjustPosition="false"
									v-model="commentContent" 
									:showConfirmBar="false"
									maxlength='200' height="50rpx" placeholder="你想说..." :selectionStart="commentContent.length"
									:selectionEnd="commentContent.length"
									confirmType="发送" @confirm="submit">
								</u-textarea>
							</view>
							<view class="flex items-center justify-center" style="width: 15%;height: 50rpx;padding: 9rpx;">
								<view class="submitStyle" @click="submit">
									发送
								</view>
								
							</view>
						</view>
						
						<view class="" style="width: 100%;" :style="{height:100+(oldLineCount-1)*70+'rpx'}">
							
						</view>
				   </view>
			</u-popup>
			
			
			<view class="bottom-part" style="">
				<view class="p-20 text-30 font-bold">
					最新子评论
				</view>
				<!-- 评论列表 -->
				<view class="comment" v-for="(subComment,index) in subCommentList " :key="index" @longpress="longPress(index)" @touchend="touchend()">
					<!-- 头像 -->
					<view class="bg-white" @click="commentToSubComment(subComment.id)">
						<view class="comment-text text-26">
							{{subComment.content}}
						</view>
						<view class="flex flex-row items-center mt-20 mb-30">
							<image class="rounded-full mr-20" :src="subComment.userAvatarUrl" mode="aspectFill" @click.stop="goSomeoneDetail(subComment.userId)"
								style="width: 50rpx;height: 50rpx;"></image>
							<view class="flex items-center" v-if="subComment.toSubCommentFlag==false">
								<view class="userNickNameStyle-1" @click.stop="goSomeoneDetail(subComment.userId)">
									{{subComment.userNickName}}
								</view>
								<view class="text-gray-500 ml-10">
									{{getTime(subComment.publishTime)}}
								</view>
							</view>
							
							<view class="toSubCommentUserNikeNameStyle" v-if="subComment.toSubCommentFlag==true">
								<view class="text-28 font-bold text-black userNickNameStyle-2" @click.stop="goSomeoneDetail(subComment.userId)"
								>{{subComment.userNickName}}</view>
								<u-icon name="arrow-right" color="#a2a5a4" size="10" bold="true"></u-icon>
								<view class="text-28 font-bold  userNickNameStyle-2">
									{{subComment.toSubCommentUserNikeName}}
								</view>
								<view class="text-gray-500 ml-10">
									{{getTime(subComment.publishTime)}}
								</view>
							</view>
							
							
						</view>
						
					
					</view>
				</view>
				<u-loadmore :status="loadStatus" />
			
			</view>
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
				showComment: false, // 评论
				bostyle:'',
				commentContent:'',
				
				popCommentPartShow:false,
				subCommentList:[],
				toSubCommentId:'',
				commentId:'',
				comment:{},
				// showShare: false, // 分享
				info: {},
				commentType:'0',
				loadStatus: 'nomore',
				noDataFlag: false,
				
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
				subCommentIndex:'',
				deleteSubCommentId:'',
				
			}
		},
		onLoad(option) {
			this.commentId = option.commentId
			this.findcommentById();
			this.findSubComment();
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
		methods: {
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
			goBackHome(){
				// uni.reLaunch({
				//     url: "../home/home"
				//   });
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
			},
			//获取点赞、回复图标 1.31
			getCommentSvg(){
				return '/static/img/icon/comment.svg';
			},
			refreshData() {
				this.findSubComment()
			},
			findcommentById(){
				var that = this;			
				var queryParam = {	
					commentId: that.commentId,
				};				
				this.$u.get('/postMessage/findCommentById', queryParam).then(res => {
					that.comment = res.data;
				    
				});
			},
			showCommentClick(){
				this.showComment=true
			},
			findSubComment(){
				var that = this;
				var queryParam = {	
					commentId: that.commentId,
				};
				this.$u.get('/postMessage/findAllSubCommentByCommentId', queryParam).then(res => {
				
					that.subCommentList =  res.data;
				});
			},
		
			
			getUserAvatar() {
				return this.comment.userAvatarUrl ? this.comment.userAvatarUrl :
					'/static/img/icon/pig.svg';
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
			commentToSubComment(toSubCommentId){
				var that=this
				this.commentType = '1';//把状态改成'1'，1是回复子评论，0是回复评论
				this.toSubCommentId = toSubCommentId;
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
			commentToComment(){
				var that=this
				this.commentType = '0';//把状态改成'0'，1是回复子评论，0是回复评论
				this.showComment=false
				this.commentContent=''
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
			// 提交评论
			submit(data) {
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
				if(that.commentType=='0'){
					this.$u.post('/postMessage/commentToComment', {
						content:that.commentContent,
						commentId:that.commentId,
					}).then(res => {
						uni.showToast({
						    title: '评论成功',
						    duration: 1000
						});
						this.popCommentPartShow = false;
						this.refreshData();
					});
				}
				
				else{
					this.$u.post('/postMessage/commentToSubComment', {
						content:that.commentContent,
						toSubCommentId:that.toSubCommentId,
						
					}).then(res => {
						uni.showToast({
						    title: '评论成功',
						    duration: 1000
						});
						this.popCommentPartShow = false;
						this.refreshData();
					});
				}
				
				
			},
			
			//2.18新增函数
			selectClick(index) {
				// console.log(index)
				var that = this;
				console.log(index);
				if(index.choiceIndex == 0){
					console.log("执行复制");
					that.copyData(that.subCommentIndex);
				}
				else if(index.choiceIndex == 1){
					console.log("执行删除");
					that.activeDeleteComment(that.subCommentIndex)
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
				that.subCommentIndex = index;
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
					data: that.subCommentList[index].content,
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
					subCommentId:that.subCommentList[index].id,
				};
				this.$u.get('/postMessage/deleteSubComment',queryParam).then(res=>{
					that.refreshData();
				})
			},
			
		
			
			
		}
	}
</script>

<style lang="scss" scoped>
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
		position: absolute;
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
	.detail-info{
		position: relative;
		padding-left: 24rpx;
		padding-right: 24rpx;
		// background-color: #909190;
		background-color: white;
		border-radius: 20rpx;
		// padding-left: 10rpx;
		// padding-right: 10rpx;
		padding-top: 20rpx;
		
	}
	.toSubCommentUserNikeNameStyle{
		display: flex;
		width: 90%;
		align-items: center;
		font-size: 24rpx;
		color: #919694;
	}
	.userNickNameStyle-1 {
	    width: auto; /* 让宽度自适应内容 */
	    // min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
	    max-width: 80%; /* 设置最大宽度为20% */
	    // background-color: #a09ea1;
	    height: 40%;
	    letter-spacing: 1rpx;
	    font-weight: bold;
	    overflow: hidden; /* 隐藏超出容器的内容 */
	    white-space: nowrap; /* 不换行 */
	    text-overflow: ellipsis; /* 显示省略号 */
		font-size: 28rpx;
	}
	.userNickNameStyle-2 {
	    width: auto; /* 让宽度自适应内容 */
	    // min-width: 20%; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
	    max-width: 40%; /* 设置最大宽度为20% */
	    // background-color: #a09ea1;
	    height: 40%;
	    letter-spacing: 1rpx;
	    font-weight: bold;
	    overflow: hidden; /* 隐藏超出容器的内容 */
	    white-space: nowrap; /* 不换行 */
	    text-overflow: ellipsis; /* 显示省略号 */
		font-size: 28rpx;
	}
	.comment{
		border-top: 1rpx solid #eeeeee;
		padding-top: 20rpx;
		// background-color: blue;
		
	}
	.comment-text{
		white-space: pre-line;
		font-size: 28rpx;
		font-weight: 340;
		color: #000000;
		// background-color: #6381ff;
		height: auto;
	}
	.top-part{
		// background-color: #19be6b;
		// width: 100%;
		position: relative;
		padding-left: 20rpx;
		padding-right: 20rpx;
		
	}
	.detail{
		background-color: white;
		position: relative;
		// height: 100%;
		border-radius: 20rpx;
		padding-bottom: 140rpx;
		// flex: 1;
	}
	.imagePart {
	    display: flex;
		// height: 700rpx;
	    // background-color: saddlebrown;
	    flex-wrap: wrap;
	    align-items: center; /* 垂直居中 */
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
	.user-nick-name{
		color: #151615;
		font-size: 30rpx;
		font-weight: bold;
		letter-spacing: 2rpx;
	}
	.comment-time{
		// background-color: #19be6b;
		position: relative; /* 使用 absolute 定位 */
		top: 0rpx; /* 顶部距离为 0，即父元素的上边缘 */
		right: 30rpx; /* 左侧距离为 0，即父元素的左边缘 */
		color: #a4a4a4;
	}
	.submitStyle{
		padding:10rpx 30rpx 10rpx 30rpx;
		border-radius: 20rpx;
		background-color: #6381ff;
		font-weight: 500;
		color: white;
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
		width: 60%;
		height: 100%;
		background-color: #f4f4f5;
		display: flex;
		align-items: center;
		border-radius: 40rpx;
		color: #8a8a8b;
		padding-left: 20rpx;
	}
	.thumbAndComment{
		position: relative;
		right: 0rpx;
		bottom: 0rpx;
		width: 100%;
		// background-color: beige;
		height: 50rpx;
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
	.commentTextContentStyle{
		text-align: justify; 
		line-height: 1.8;
		white-space: pre-line;  /* 允许文本换行 */
		word-wrap: break-word; /* 换行时自动在单词内断开 */
		display: -webkit-box;
		-webkit-box-orient: vertical;
		
		margin-bottom: 20rpx;
		padding-left: 30rpx;
		padding-right: 30rpx;
		
	}
	.category-name{
		color: #a09ea1;
		font-size: 25rpx;
	}
	.thumbAndCommentSvg{
		width: 45rpx;
		height: 45rpx;
		border-radius: 100%;
		// margin-left: 10rpx;
		// margin-top: 10rpx;
	}
</style>
