<template>
	<view class="setting-page">
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBack()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				个人信息
			</view>
		</u-navbar>
		<!-- #endif -->
		<view class="setting-part">
			<view class="set-part" style="height: 30%;">
				<view class="avatar-part">
					<view class="flex items-center" style="gap: 20rpx;">
						头像
						<u-icon name="reload" color="#d7dad8" size="24"  @click="exchangeAvatar()"></u-icon>
					</view>
					
					<view class="" @click="chooseAvatar()">
						<image :src="userSettingObj.avatarUrl" mode="aspectFill" class="avatar-image"></image>
					</view>
				</view>
				
				<view class="nickname-part">
					<view class="flex items-center" style="gap: 40rpx;">
						昵称
						<u-icon name="reload" color="#d7dad8" size="24"  @click="exchangeNickName()"></u-icon>
						<view class="text-tip" style="font-size: 30rpx;">
							{{userSettingObj.nickName}}
						</view>
					</view>
					<view class="flex justify-center mr-20 revise-text" @click="showInputDialog('nickname')">
						修改
					</view>
					
				</view>
				
				<view class="sign-part">
					<view class="flex items-center" style="width: 80%;gap: 20rpx;">
						个性签名
						<view class="signature-content">
							{{userSettingObj.signature}}
						</view>
					</view>
					<view class="flex justify-center mr-20 revise-text" @click="showInputDialog('signature')">
						修改
					</view>
				</view>
			</view>
			<view class="set-part" style="height: 45%;">
				<view class="college-part justify-between">
					学校
					<view class="text-tip mr-20" style="font-size: 30rpx;">
						{{userSettingObj.userCollage}}
					</view>
					<view class="flex justify-end mr-20 revise-text" @click="showInputDialog('userCollage')">
						修改
					</view>
				</view>
				<view class="grade-part">
					<view class="flex flex-col" style="gap: 20rpx;">
						<view class="">
							所在年级
						</view>
						<view class="text-tip">
							用于论坛活动
						</view>
					</view>
					<!-- <view class="flex items-center justify-between mr-20 bg-gray" style="width: 40%;">
						<view class="flex justify-center bg-gray-100" style="width: 70%;">
							<view class="text-tip mr-20 bg-blue" style="font-size: 30rpx;">
								{{userGrade}}
							</view>
							
						</view>
						<view class="flex justify-end revise-text" style="width: 30%;" @click="chooseGrade">
							选择
						</view>
					</view> -->
					<view class="flex text-tip ml-20 mr-20" style="font-size: 30rpx;width: 60%;">
						<view class="overflow-style" style="width: 70%;text-align: end;">
							{{userGrade}}
						</view>
						<view class="flex justify-end revise-text" style="width: 30%;" @click="chooseGrade">
							选择
						</view>
					</view>
					
					
				</view>
				<view class="school-part">
					<view class="flex flex-col" style="gap: 20rpx;width: 30%;">
						<view class="">
							所属学院
						</view>
						<view class="text-tip">
							学院信息不会泄露
						</view>
					</view>
					<view class="flex text-tip ml-20 mr-20" style="font-size: 30rpx;width: 60%;">
						<view class="overflow-style" style="width: 70%;text-align: end;">
							{{school}}
						</view>
						<view class="flex justify-end revise-text" style="width: 30%;" @click="showInputDialog('school')">
							修改
						</view>
					</view>
				</view>
				<view class="gender-part">
					<view class="flex flex-col" style="gap: 20rpx;">
						<view class="">
							性别
						</view>
						<view class="text-tip">
							请选择性别
						</view>
					</view>
					<view class="flex items-center justify-between mr-20" style="width: 40%;">
						<view class="flex justify-center " style="width: 70%;">
							<view class="text-tip mr-20" style="font-size: 30rpx;width: 70%;text-align: end;">
								{{sex}}
							</view>
						</view>
						<view class="flex justify-end revise-text" style="width: 30%;" @click="exchangeSex">
							更换
						</view>
					</view>
				</view>
				
			</view>
			<view class="set-part" style="height: 10%;">
				<view class="mobile-part">
					<view class="flex flex-col" style="gap: 10rpx;">
						<view class="">
							手机号
						</view>
						<view class="text-tip">
							请完善手机号
						</view>
					</view>
					<view class="flex items-center justify-end mr-20" style="width: 40%;">
						<view class="flex justify-center " style="width: 70%;">
							<view class="text-tip mr-20" style="font-size: 30rpx;">
								{{mobile}}
							</view>
							
						</view>
						<!-- <view class="flex justify-end revise-text" style="width: 30%;">
							修改
						</view> -->
					</view>
					
				</view>
			</view>
		</view>
		<view class="bottom-element" @click="updateUserSettingInfo()">
			保存信息
		</view>
		<view class="" style="">
			<u-action-sheet 
			@close="closePopUp()" 
			@select="selectClick" 
			:closeOnClickOverlay="true" 
			:closeOnClickAction="true" 
			:actions="timeList" 
			:title="title" 
			:show="showSelectedTime"
			:safe-area-inset-bottom="true">
			</u-action-sheet>
		</view>
	</view>
</template>

<script>
		import store from '@/store/index.js';
	export default {
		data() {
			return {
				userSettingObj:[],
				userGrade:'',
				// BaseUrl:'http://127.0.0.1:8080/api',
				// BaseUrl:'https://www.zongdago.com/api',
				BaseUrl:store.state.baseUrl,
				// 学院
				school:'',
				sex:'',
				showSelectedTime:false,
				mobile:'',
				avatarImageList:[],
				timeList: [
					{
					    name: '20级',
						value:'20',
					    fontSize: '20'
					},
				    {
				        name: '21级',
						value:'21',
				        fontSize: '20'
				    },
				    {
				        name: '22级',
						value:'22',
				        fontSize: '20'
				    },
				    {
				        name: '23级',
						value:'23',
				        fontSize: '20'
				    },
				    {
				        name: '24级',
						value:'24',
				        fontSize: '20'
				    },
				    {
				        name: '25级',
						value:'25',
				        fontSize: '20'
				    },
				],
				title:'选择年级',
			}
		},
		// 监听导航栏按钮点击
		onNavigationBarButtonTap() {
			this.goSet()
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
		onLoad() {
			this.findUserSettingById();
		},
		methods: {
			// showInputDialog() {
			// 	var that=this;
			//       uni.showModal({
			//         title: '请写入个性签名',
			//         content: that.userSettingObj.signature,
			//         editable:true,//是否显示输入框
			// 		placeholderText:'请输入',//输入框提示内容
			//         confirmText: '确认',
			//         cancelText: '取消',
			//         success: (res) => {
			//           that.userSettingObj.signature=res.content
			//         } 
			//       });
			// },
			exchangeNickName(){
				var that = this;
				that.$u.get("/user/exchangeNickName").then(res=>{
					that.userSettingObj.nickName=res.data;
					
				})
			},
			exchangeAvatar(){
				// console.log(1)
				var that = this;
				that.$u.get("/user/exchangeAvatar").then(res=>{
					that.userSettingObj.avatarUrl=res.data;
	
				})
			},
			chooseAvatar() {
				var that = this;
				uni.chooseImage({
					count: 1,
					success: function(res) {
						var header = {};
						var tokenName = uni.getStorageSync('tokenName');
						var tokenValue = uni.getStorageSync('tokenValue');
						header[tokenName] = tokenValue;
						uni.uploadFile({
							url: that.BaseUrl + '/storage/upload',
							filePath: res.tempFilePaths[0],
							header: header,
							name: 'file_data',
							formData: {},
							success: (uploadFileRes) => {
								// console.log(res.tempFilePaths[0])
								var jsonData=JSON.parse(uploadFileRes.data)
								// console.log(jsonData.data[0])
								that.userSettingObj.avatarUrl = jsonData.data[0];

								// that.updateAvatar(JSON.parse(uploadFileRes.data).data[0]);
							}
						});
					}
				});
			},
			updateUserSettingInfo(){
				var that=this;
				this.$u.post('/user/updateUserSettingInfo', {
				    avatarUrl: that.userSettingObj.avatarUrl,
				    nickName: that.userSettingObj.nickName,
				    signature: that.userSettingObj.signature,
					grade:that.userSettingObj.grade,
					school:that.userSettingObj.school,
					userCollage:that.userSettingObj.userCollage,
					sex:that.userSettingObj.sex
				}).then(res => {
					uni.showToast({
					    title: '保存成功',
					    duration: 1000
					});
					setTimeout(() => {
					        uni.reLaunch({
					        	url:'/pages/mine/mine'
					        })
					    }, 1000); // 延迟时间与 Toast 提示持续时间保持一致
					
					// console.log(that.testImgList)
				});
			},
			exchangeSex(){
				this.userSettingObj.sex=!this.userSettingObj.sex
				this.getUserSex(this.userSettingObj.sex)
			},
			selectClick(index) {
				// console.log(index)
				var name = index.name;
				var value =index.value
				// console.log(name)
				// var number = parseInt(name.match(/\d+/)[0]);
				this.userGrade=name;
				this.userSettingObj.grade=(parseInt(value)-19).toString();
				// console.log(this.userSettingObj.grade)
				// console.log(number); 
				// this.MoreShow=false;
				// console.log("点击了第"+index + 1+"项,内容为："+this.moreList[index].name)
			},
			closePopUp(){
				this.showSelectedTime=false;
			},
			chooseGrade(){
				this.showSelectedTime=true;
			},
			showInputDialog(field) {
				var that = this;
				var title = ''; // 对话框标题
				var placeholderText = ''; // 输入框提示内容
				var currentValue = ''; // 当前字段的值
		
				// 根据字段确定对话框标题和提示内容
				switch (field) {
					case 'nickname':
						title = '修改昵称';
						placeholderText = '请输入新昵称';
						currentValue = that.userSettingObj.nickName;
						break;
					case 'signature':
						title = '修改个性签名';
						placeholderText = '请输入个性签名';
						currentValue = that.userSettingObj.signature;
						break;
					case 'school':
						title = '修改学院';
						placeholderText = '请输入学院名称';
						currentValue = that.userSettingObj.school;
						break;
					case 'userCollage':
						title = '修改学校';
						placeholderText = '请输入学校名称';
						currentValue = that.userSettingObj.userCollage;
						break;
					// 可以根据需要添加其他字段的处理逻辑
				}
		
				// 显示模态对话框
				uni.showModal({
					title: title,
					content: currentValue,
					editable: true,
					placeholderText: placeholderText,
					confirmText: '确认',
					cancelText: '取消',
					success: (res) => {
						// 如果用户点击了确认按钮，则更新相应字段的值
						if (res.confirm) {
							switch (field) {
								case 'nickname':
									that.userSettingObj.nickName = res.content;
									break;
								case 'signature':
									that.userSettingObj.signature = res.content;
									break;
								case 'school':
									that.userSettingObj.school = res.content;
									that.school=res.content
									break;
								case 'userCollage':
									that.userSettingObj.userCollage = res.content;
									break;
								// 可以根据需要添加其他字段的更新逻辑
							}
						}
					}
				});
			},
			getUserMobile(value){
				this.mobile=value.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
				// console.log(this.mobile)
			},
			getUserSex(value){
				if(!value){
					this.sex='男'
				}else{
					this.sex='女'
				}
			},
			getUserGrade(value) {
			    var that = this;
			    if (value === '0') {
			        that.userGrade = '未知';
			    } else {
			        var numericValue = parseInt(value); // 将字符串转换为数字
			        var result = (19 + numericValue).toString(); // 将计算结果转换为字符串
			        that.userGrade = result+'级';
			    }
				// console.log(that.userGrade)
			},

			goBack(){
				uni.showModal({
						title: '提示',
						content: '您已保存信息了吗？',
						success: function(res) {
						if (res.confirm) {
						    // 执行确认后的操作
							uni.reLaunch({
								url:'/pages/mine/mine'
							})
						} 
						else {
							// 执行取消后的操作
						}
					}
				})
				// uni.reLaunch({
				//     url: "../home/home"
				//   });
				
			},
			
			findUserSettingById(){
				var that = this;
				// var userParam = {
				// 	userId : '001'
				// }
				// that.$u.post("/user/findUserById")
				that.$u.get("/user/findUserSettingById").then(res=>{
					// console.log(res.data);
					that.userSettingObj=res.data;
					
					that.getUserGrade(that.userSettingObj.grade)
					that.school=that.userSettingObj.school
					that.getUserSex(that.userSettingObj.sex)
					that.getUserMobile(that.userSettingObj.mobile)
					// console.log(that.userSettingObj)
				})
			},
			signout(){
				this.$u.get("/user/signOut").then(res=>{
					
				})
			},
		},
		
		
	}
</script>

<style lang="scss" scoped>
	::v-deep.u-action-sheet__item-wrap {
			overflow: auto;
			max-height: 80vh;
		}
	.setting-page{
		position: absolute;
		height: 100%;
		width: 100%;
		// background:linear-gradient(to top right,#cfffff,#F7FBFF,#fef6fe);
		background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
		.setting-part{
			display: flex;
			flex-direction: column;
			gap: 30rpx;
			padding-top: 20rpx;
			height: 100%;
			background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
			// width: 100%;
			margin-top: 20rpx;
			padding-left: 30rpx;
			padding-right: 30rpx;
			.set-part{
				
				position: relative;
				// margin-top: 60rpx;
				box-shadow:#e8e8e8 6rpx 6rpx 10px;
				background-color: white;
				display: flex; /* 使用 Flex 布局 */
				flex-direction: column;
				
				border-radius: 20rpx;
				padding-left: 30rpx;
				padding-right: 30rpx;
				// width: 100%;
				// background-color: #ddffff;
				.text-tip{
					color: #6e6f6e;
					font-size: 24rpx;
					font-weight: 400;
				}
				.avatar-part{
					display: flex;
					align-items: center;
					height: 40%;
					// width: 100%;
					// background-color: #ddffff;
					border-bottom:2rpx solid rgba(218, 218, 218, 1.0);
					font-size: 30rpx;
					font-weight: 500;
					justify-content: space-between;
					.avatar-image{
						width: 120rpx;
						height: 120rpx;
						margin-right: 20rpx;
						border-radius: 50%;
						// border-style: solid;
						// border-color: #FEFEFE;
						// position: relative;
						// top: -50rpx;
						// right: 60rpx;
						
					}
				}
				.nickname-part{
					display: flex;
					align-items: center;
					justify-content: space-between;
					height: 30%;
					// width: 100%;
					border-bottom:2rpx solid rgba(218, 218, 218, 1.0);
					font-size: 30rpx;
					font-weight: 500;
				}
				.sign-part{
					display: flex;
					align-items: center;
					height: 30%;
					width: 100%;
					font-size: 30rpx;
					font-weight: 500;
					// background-color: #856be5;
					justify-content: space-between;
					// border-bottom: solid rgba(211, 220, 50, .6);
				}
				.college-part{
					display: flex;
					align-items: center;
					height: 20%;
					// width: 100%;
					font-size: 30rpx;
					font-weight: 500;
					border-bottom:2rpx solid rgba(218, 218, 218, 1.0);
				}
				.grade-part{
					display: flex;
					align-items: center;
					height: 25%;
					// width: 100%;
					font-size: 30rpx;
					font-weight: 500;
					justify-content: space-between;
					border-bottom:2rpx solid rgba(218, 218, 218, 1.0);
				}
				.school-part{
					display: flex;
					align-items: center;
					height: 30%;
					// width: 100%;
					font-size: 30rpx;
					font-weight: 500;
					justify-content: space-between;
					border-bottom:2rpx solid rgba(218, 218, 218, 1.0);
				}
				.gender-part{
					display: flex;
					align-items: center;
					height: 25%;
					// width: 100%;
					font-size: 30rpx;
					font-weight: 500;
					justify-content: space-between;
					// border-bottom: solid rgba(211, 220, 50, .6);
				}
				.mobile-part{
					display: flex;
					align-items: center;
					height: 100%;
					// width: 100%;
					font-size: 30rpx;
					font-weight: 500;
					justify-content: space-between;
					// border-bottom: solid rgba(211, 220, 50, .6);
				}
			}
		}
	}
	.revise-text{
		font-size: 30rpx;
		// width: 20%;
		color: #989a9a;
		font-weight: 400;
	}
	.overflow-style{
		overflow: hidden; /* 隐藏超出容器的内容 */
		white-space: nowrap; /* 不换行 */
		text-overflow: ellipsis; /* 显示省略号 */
	}
	.signature-content{
		// background-color: #00f8ff;
		font-size: 30rpx;
		// font-weight: 200;
		// color: #9c9b9b;
		color: #6e6f6e;
		// font-size: 24rpx;
		font-weight: 400;
		overflow: hidden; /* 隐藏超出容器的内容 */
		white-space: nowrap; /* 不换行 */
		text-overflow: ellipsis; /* 显示省略号 */
		width: 70%; /* 让宽度自适应内容 */
		// min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
		max-width: 70%; /* 设置最大宽度为20% */
		// white-space:nowrap;
	}
	.bottom-element {
	  position: fixed;
	  display: flex;
	  align-items: center;
	  justify-content: center;
	  color: #ffffff;
	  width: 220rpx;
	  height: 70rpx;
	  font-size: 32rpx;
	  background-color: #63a7ff;
	  box-shadow:#999999 0px 0px 10px; 
	  // background-color: rgba(182, 186, 185, 0.2);
	  // background:linear-gradient(to right,#f5e2f5,#F7FBFF,#d4f4f4);
	  // box-shadow: 0rpx 4rpx 8rpx 0rpx rgba(0, 0, 0, 0.08);
	  letter-spacing: 1rpx;
	  opacity: 0.8;
	  border-radius: 10rpx;
	  bottom: 80rpx; /* 距离底部的距离，根据需要调整 */
	  left: 50%; /* 将按钮居中 */
	  transform: translateX(-50%); /* 使按钮居中 */
	}

	
	.nav-center{
		font-size: 38rpx;
		font-weight: 500;
		/* width: 90%; */
		height: 100%;
		/* background-color: blue; */
		display: flex;
		align-items: center;
		position: relative;

	}
	
</style>