<template>
	<!-- 首页/发布页 -->
	<view class="release">
		<!-- 遮罩层 -->
		<div v-if="showOverlay" class="overlay"></div>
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
				发布
			</view>
		</u-navbar>
		<!-- #endif -->
		<view class="categoryPart">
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
								<view class="sub-category-list-content-r" :style="{width: (subCategoryList.length * 30) + 'rpx'}" @click="chooseSubCategory(subCategoryList)" v-if="subCategory!=subCategoryList">
								    {{subCategoryList}}
								</view>
			
								<view class="sub-category-list-content-l" :style="{width: (subCategoryList.length * 30) + 'rpx'}" v-if="subCategory==subCategoryList">
									{{subCategoryList}}
								</view>
							</view>
						</view>	
					</u-scroll-list>
				</view>
				
					
				
			</view>
			<view class="release-card">
				<!-- 文本域 -->
				<!-- <view class="text-gray-500 my-20">
					想说点啥
				</view> -->
				<!-- <view class="">
					{{ this.$store.state.count }}
				</view> -->
				<u-textarea v-model="postTextContent" maxlength='500' height="150" placeholder="你想在帖子上写下..." count
					confirmType="done">
				</u-textarea>
				<!-- 上传多图 -->
				<!-- <view class="text-gray-500 my-20" >
					分享图片
				</view> -->
				<view class="mt-20">
					<u-upload :fileList="imgList" @afterRead="handUpload" @delete="deletePic" name="1" multiple
						:maxCount="20" previewFullImage>
					</u-upload>
				</view>
				
				<view class="connectionPart">
					<view class="connection-way">
						<view class="mr-10">
							•
						</view>
						<view class="">
							联系方式
						</view>
						<view class="">
							<switch color="#1f79e5" style="transform:scale(0.6)" @change="switch1Change"/>
						</view>
					</view>
					<view class="" v-if="showConnectionPart">
					<!-- <view class=""> -->
						
						<view class="connection-tip">
							仅本校认证用户有权限获取您的联系方式
						</view>
						<view class="mt-10">
							<u--input
							    placeholder="请填写您的手机号"
							    border="surround"
							    v-model="userMobile"
							    @change="change"
							  ></u--input>
						</view>
						<view class="mt-10 select-connection-time">
							联系方式有效期
							<view class="select-time" @click="chooseTime" :style="{width: (expirationDate.length * 50) + 'rpx'}">
								<view class="mr-10">
									{{expirationDate}}
								</view>
								
								<u-icon name="arrow-right" size="14"></u-icon>
								<!-- <view class="">
									>
								</view> -->
							</view>
						</view>
						
					</view>
					
				</view>
					<!-- <view class="iconfont iconcaidan text-50 mx-10 animate__animated" hover-class="animate__jello"></view>
					<view class="iconfont iconhuati text-50 mx-10 animate__animated" hover-class="animate__jello"></view>
					<view class="iconfont icontupian text-50 mx-10 animate__animated" hover-class="animate__jello"
						@click="chooseImg"></view> -->
				<view class="submit-button">
					<u-button text="发布帖子" color="linear-gradient(to right,#d8fcff,#e3f7ff,#f2f1ff,#fbedfd)"
						:customStyle="{width:'450rpx',height:'100rpx',color:'black',borderRadius:'50rpx'}" @click="prepareToSubmit()"></u-button>
				</view>
				<view class="descriptionPart">
					<view class="descriptionPart-row1">
						<view class="">
							发布请遵守
						</view>
						<view class="communityCovenants">
							《社区公约》
						</view>
					</view>
					<view class="descriptionPart-row2">
						学校及相关部门有权获取您的
					</view>
					<view class="descriptionPart-row3">
						相关信息
					</view>
				</view>
				<!-- background:linear-gradient(to right,#d8fcff,#e3f7ff,#f2f1ff,#fbedfd); -->
			</view>
			<view class="" >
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
		
		
	
		<!-- <view class="" @click="getOtherData" style="background-color: aqua;margin-top: 20rpx; margin-left: 20rpx;">
			获取其他数据
		</view> -->
		
		
		
		<!-- 中间弹出公告栏 -->
		<!-- <u-popup :show="popupShow" round="20" mode="center" :customStyle="{width:'80%'}">
			<view class="flex flex-col justify-center items-center m-20">
				<view class="flex justify-center items-center">
					<image class="notice-img" src="/static/img/demo/summer.svg" mode="widthFix"></image>
				</view>
				<view class="flex flex-col my-20">
					<view>严禁发表以下信息：</view>
					<view>1、散布淫秽、色情、赌博、暴力、凶杀、恐怖或者教唆犯罪的信息</view>
					<view>2、侮辱或者诽谤他人，侵害他人合法权益的信息</view>
					<view>3、煽动民族仇恨、民族歧视，破坏民族团结的信息</view>
				</view>
				<u-button :customStyle="btnStyle" :ripple="true" shape="circle" @click="closePopup">朕知道了</u-button>
			</view>
		</u-popup> -->
		
		<!-- 底部弹出操作菜单 -->
		<!-- <u-action-sheet :description="actionDesc" round="20" :actions="actionList" :show="actionShow"
			:safeAreaInsetBottom="true" cancelText="取消" @select="selectAction" @close="actionShow = false">
		</u-action-sheet> -->
	</view>
</template>

<script>
	import store from '@/store/index.js';
	export default {		
		data() {
			return {
				userMobile:'',
				showConnectionPart:false,
				categoryList:'',
				// BaseUrl:'http://127.0.0.1:8080/api',
				// BaseUrl:'https://www.zongdago.com/api',
				BaseUrl:store.state.baseUrl,
				subCategory:'',
				postTextContent: '',
				showOverlay: false, // 控制遮罩层显示与隐藏
				showSelectedTime:false,
				// 联系方式有效期，初始值为1年
				expirationDate:"1天",
				timeList: [
				    {
				        name: '1天',
				        fontSize: '20'
				    },
				    {
				        name: '2天',
				        fontSize: '20'
				    },
				    {
				        name: '3天',
				        fontSize: '20'
				    },
				    {
				        name: '1周',
				        fontSize: '20'
				    },
				    {
				        name: '2周',
				        fontSize: '20'
				    },
				    {
				        name: '1个月',
				        fontSize: '20'
				    },
				    {
				        name: '3个月',
				        fontSize: '20'
				    },
				    {
				        name: '6个月',
				        fontSize: '20'
				    },
				    {
				        name: '1年',
				        fontSize: '20'
				    }
				],

				title:'选择有效期',
				// 操作菜单
	
				actionShow: false,
				// 图片列表
				imgList: [
					// {
					// 	url: '/static/img/demo/autumn.svg',
					// },
					// {
					// 	url: '/static/img/demo/winter.svg',
					// }
				],
				testImgList:[],
				
				// 弹窗公告
				popupShow: true,
				// 按钮配置
				btnStyle: {
					width: "450rpx",
					height: "75rpx",
					background: "linear-gradient(-45deg,#01906c,#34D399)",
					color: "#FFFFFF",
					fontSize: "30rpx"
				},
				// 草稿箱提示
				draftShow: true,
				form: {
					imgs: ''
				}
			}
		},
		// 监听返回按钮
		// onBackPress() {
		// 	// 如果有内容
		// 	if ((this.postTextContent || this.imgList.length) && this.draftShow) {
		// 		this.tipDraft()
		// 		return true // 不执行默认返回
		// 	}
		// },
		onPageScroll(event) {
		    // 获取滚动的距离
		    const scrollTop = event.scrollTop;
		    const navbarInstance = this.$refs.navbar;
		    // 根据滚动距离动态改变颜色
		    if (scrollTop > 20) {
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
			this.getCategoryList();
			// this.requestSubscribeMessage();
			
			
			
			uni.getStorage({
				key: 'releaseDraft',
				success: (res) => {
					const data = JSON.parse(res.data)
					this.postTextContent = data.postTextContent
					this.imgList = data.imgList
				}
			})
		},
	
		methods: {
			requestSubscribeMessage(){
				//uniapp封装了wx.requestSubscribeMessage接口
				  console.log("hello");
				uni.requestSubscribeMessage({
				 tmplIds: ['SH_jRCLFvnlAEHP4LU4VRL-r-YCxXanhp3BGZiIRIAk'],
				  success (res) {
					  console.log(res);
				  }
				})

			},
			generateNewDate(expirationPeriod) {
			    // 获取当前日期
			    const now = new Date();
			    
			    // 根据不同的时间段计算过期时间
			    let newDate = new Date(now);
			    switch (expirationPeriod) {
			        case '1天':
			            newDate.setDate(now.getDate() + 1);
			            break;
			        case '2天':
			            newDate.setDate(now.getDate() + 2);
			            break;
			        case '3天':
			            newDate.setDate(now.getDate() + 3);
			            break;
			        case '1周':
			            newDate.setDate(now.getDate() + 7);
			            break;
			        case '2周':
			            newDate.setDate(now.getDate() + 14);
			            break;
			        case '1个月':
			            newDate.setMonth(now.getMonth() + 1);
			            break;
			        case '3个月':
			            newDate.setMonth(now.getMonth() + 3);
			            break;
			        case '6个月':
			            newDate.setMonth(now.getMonth() + 6);
			            break;
			        case '1年':
			            newDate.setFullYear(now.getFullYear() + 1);
			            break;
			        default:
			            // 如果时间段不匹配，则返回 null 或者默认日期
			            return null;
			    }
			    
			    return newDate;
			},
			change(e) {
			    // console.log('change', e);
			},
			chooseTime(){
				this.showSelectedTime=true;
			},
			closePopUp(){
				this.showSelectedTime=false;
			},
			selectClick(index) {
				// console.log(index)
				var name = index.name;
				// console.log(name)
				// var number = parseInt(name.match(/\d+/)[0]);
				this.expirationDate=name;
				// console.log(number); 
				// this.MoreShow=false;
				// console.log("点击了第"+index + 1+"项,内容为："+this.moreList[index].name)
			},
			chooseSubCategory( value){
				this.subCategory = value;
				
			},
			getCategoryList(){
				var that = this;
				this.$u.get('/postMessage/findCategory').then(res => {
					that.categoryList = res.data.category;
					
				});
			},
			// // 提示保存为草稿
			// tipDraft() {
			// 	uni.showModal({
			// 		content: "是否要保存为草稿",
			// 		cancelText: "不保存",
			// 		confirmText: "保存",
			// 		success: res => {
			// 			// 确定
			// 			if (res.confirm) this.saveDraft()
			// 			// 取消
			// 			else uni.removeStorage({
			// 				key: 'releaseDraft'
			// 			})
			// 			this.draftShow = false
			// 			uni.navigateBack()
			// 		}
			// 	})
			// },
			switch1Change: function (e) {
						            // console.log('switch1 发生 change 事件，携带值为', e.detail.value)
									this.showConnectionPart=!this.showConnectionPart
									if(!this.showConnectionPart){
										this.userMobile=''
									}
						        },
			goBackHome(){
				// uni.reLaunch({
				//     url: "../home/home"
				//   });
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
			},
			seeImgList(){
				var that= this;
				console.log(that.imgList);
			},
			// // 保存草稿
			// saveDraft() {
			// 	uni.setStorage({
			// 		key: 'releaseDraft',
			// 		data: JSON.stringify({
			// 			postTextContent: this.postTextContent,
			// 			imgList: this.imgList
			// 		})
			// 	})
			// },
			// 提交
			
			submit() {
				this.$u.get('/user/isLogin').then(res => {
					if(res.data==true){
						var that = this;
						
						if(!that.subCategory){
							uni.showToast({
							    title: '请选择帖子类型',
							    icon: 'error',
							    duration: 1000
							});
							return;
						}
						if (that.showConnectionPart && !that.userMobile) {
						    uni.showToast({
						        title: '请输入手机号',
						        icon: 'error',
						        duration: 1000
						    });
						    return;
						}
						
						// 检查手机号是否有效
						if (!/^1[3-9]\d{9}$/.test(that.userMobile)&& that.showConnectionPart) {
						    uni.showToast({
						        title: '非有效手机号',
						        icon: 'error',
						        duration: 1000
						    });
						    return;
						}
						if (that.postTextContent.length ==0) {//文本不能为空
							uni.showToast({
								title: '文本不能为空',
								icon: 'error',
								duration: 1000
							});
							that.showOverlay = false;
							return;
						}
						// 显示遮罩层
						that.showOverlay = true;
						uni.showToast({
						        title: '上传中,请稍等',
						        icon: 'loading',
						        duration: 50000, // 设置一个较长的时间，确保上传完成前提示一直存在
						});
						// 封装上传图片的逻辑为 Promise
						function uploadImage(url) {
						    return new Promise((resolve, reject) => {
						        var header = {};
						        var tokenName = uni.getStorageSync('tokenName');
						        var tokenValue = uni.getStorageSync('tokenValue');
						        header[tokenName] = tokenValue;
									
						        uni.uploadFile({
						            url: that.BaseUrl + '/storage/upload',
						            filePath: url,
						            header: header,
						            name: 'file_data',
						            formData: {},
						            success: (uploadFileRes) => {
						                var jsonStr = JSON.parse(uploadFileRes.data);
						                that.testImgList.push({ url: jsonStr.data[0] });
						                resolve();
						            },
						            fail: (error) => {
						                reject(error);
										uni.showToast({
										    title: '网络问题，稍后重试',
										    icon: 'error',
										    duration: 2000
										});
										that.showOverlay = false;
										return;
						            }
						        });
						    });
						}
									
						// 使用 Promise.all 来等待所有图片上传完成
						Promise.all(that.imgList.map(item => uploadImage(item.url)))
						    .then(() => {
						        // 图片上传完成后执行提交逻辑
						        const extractedUrls = that.testImgList.map(item => item.url);
						        const urlString = extractedUrls.join(',');
									
						        if (that.postTextContent.length > 500) {
						            uni.showToast({
						                title: '字数过长，不可超过500字',
						                icon: 'error',
						                duration: 2000
						            });
									that.showOverlay = false;
						            return;
						        }
								
								
								// 执行提交逻辑
						        this.$u.post('/postMessage/addPostMessage', {
						            postTextContent: that.postTextContent,
						            subCategoryName: that.subCategory,
						            postImageUrl: urlString,
									userMobile:that.userMobile,
									expirationDate:that.generateNewDate(that.expirationDate)
						        }).then(res => {
						            uni.showToast({
						                title: '提交成功，帖子审核中',
						                duration: 2000
						            });
									setTimeout(() => {
									        that.showOverlay = false;
									        that.testImgList = [];
									        that.imgList = [];
									        uni.switchTab({
									            url: '../home/home'
									        });
									    }, 2000); // 延迟时间与 Toast 提示持续时间保持一致
								
						        }).catch(error => {
									// 请求失败的处理逻辑
									that.testImgList = [];
									that.imgList = [];
									that.showOverlay = false;
								});
						    })
						    .catch((error) => {
								// that.testImgList = [];
								// that.imgList = [];
						        console.error('上传图片失败:', error);
						        // 处理图片上传失败的逻辑
						    });
							if(!that.postTextContent.trim()&&that.imgList.length===0){
								that.showOverlay = false;
							}
					}
					else{//没登陆
						uni.removeStorageSync('tokenName');
						uni.showModal({
							title: '提示',
							content: '您还未登录，是否一键登录',
							success: function (res) {
								if (res.confirm) {
									uni.reLaunch({
											url: "../mine/login"
										});
								} else if (res.cancel) {
									
								}
							}
						});
					}
	
				});
			    
			},
			prepareToSubmit(){
				var that = this;
				if(!that.subCategory){
					uni.showToast({
					    title: '请选择帖子类型',
					    icon: 'error',
					    duration: 1000
					});
					return;
				}
				if (that.showConnectionPart && !that.userMobile) {
				    uni.showToast({
				        title: '请输入手机号',
				        icon: 'error',
				        duration: 1000
				    });
				    return;
				}
				
				// 检查手机号是否有效
				if (!/^1[3-9]\d{9}$/.test(that.userMobile)&& that.showConnectionPart) {
				    uni.showToast({
				        title: '非有效手机号',
				        icon: 'error',
				        duration: 1000
				    });
				    return;
				}
				if (that.postTextContent.length ==0) {//文本不能为空
					uni.showToast({
						title: '文本不能为空',
						icon: 'error',
						duration: 1000
					});
					that.showOverlay = false;
					return;
				}
				uni.showModal({
					title: '提示',
					content: '您编辑好了吗？提交之后帖子需要进行审核',
					success: function (res) {
						if (res.confirm) {
							that.submit();
						} else if (res.cancel) {
							return;
						}
					}
				});
			},
			// 删除图片
			deletePic(event) {
				this.imgList.splice(event.index, 1)
			},
			// 手动上传
			async handUpload(event) {
				var that=this;
				// 当设置 mutiple 为 true 时, file 为数组格式，否则为对象格式
				let chooseList = [].concat(event.file) // 当前选中列表
				console.log(chooseList.length)
				// 将每张图片的路径加入imgList数组
				if(that.imgList.length+chooseList.length>9){
					uni.showToast({
									title: '最多只能选择9张图片',
									icon: 'none'
								});
					return;
				}
				let fileListLen = this.imgList.length // 原始文件列表
				// 将选中的文件添加到文件列表
				chooseList.map((item) => {
					this.imgList.push({
						...item,
						status: '',
						message: ''
					})
				})
				// console.log(that.imgList)
				// console.log("调用了chooseImg");
				// 处理选择的多张图片
				
				// console.log("testImgList"+that.testImgList)
				// console.log("imgList"+that.imgList)
				// that.chooseImg();
			},
			// 手动上传提交
			// async handUploadSubmit() {
			// 	if (!this.imgList.length) return uni.showToast({
			// 		title: '请选择文件',
			// 		icon: 'none'
			// 	})
			// 	let imgList = []
			// 	for (let index of this.imgList) {
			// 		let url = this.imgList[index].url
			// 		// 上传本地文件
			// 		if (url.startsWith('blob')) url = await this.uploadFilePromise(url)
			// 		imgList[index] = url
			// 	}
			// 	this.form.imgs = imgList.join(',')
			// },
			
			// 上传图片
			// uploadFilePromise(url) {
			// 	return new Promise((resolve, reject) => {
			// 		let a = uni.uploadFile({
			// 			url: 'http://192.168.2.21:7001/upload', // 仅为示例，非真实的接口地址
			// 			filePath: url,
			// 			name: 'file',
			// 			formData: {
			// 				user: 'test'
			// 			},
			// 			success: (res) => {
			// 				setTimeout(() => {
			// 					resolve(res.data.url)
			// 				}, 1000)
			// 			}
			// 		})
			// 	})
			// },
			// 底部操作
			// handleBottom(type) {
			// 	switch (type) {
			// 		case 'upload':
			// 		//this.$refs.upload访问<u-upload ref="upload" :fileList="imgList"....这个组件
			// 			this.$refs.upload.chooseFile()
			// 			break
			// 	}
			// },


			// 1.18修改
			// chooseImg() {
			//     var that = this;
			// 	console.log("调用了chooseImg");
			//     // 通过uni.chooseImage选择图片
			//     uni.chooseImage({
			//         count: 9, // 允许选择的图片数量为3张，你可以根据需要调整这个值
			//         success: function(res) {
			//             // 处理选择的多张图片
			//             for (var i = 0; i < res.tempFiles.length; i++) {
			//                 var header = {};
			//                 var tokenName = uni.getStorageSync('tokenName');
			//                 var tokenValue = uni.getStorageSync('tokenValue');
			//                 header[tokenName] = tokenValue;
			    
			//                 // 将每张图片的路径加入imgList数组
			// 				if(that.imgList.length+res.tempFiles.length>=9){
			// 					uni.showToast({
			// 					                title: '最多只能选择9张图片',
			// 					                icon: 'none'
			// 					            });
			// 					return;
			// 				}
			                
			// 				console.log(res.tempFiles[i].path)
			//                 // 上传图片
			//                 uni.uploadFile({
			//                     url: that.BaseUrl + '/storage/upload',
			//                     filePath: res.tempFiles[i].path,
			//                     header: header,
			//                     name: 'file_data',
			//                     formData: {},
			//                     success: (uploadFileRes) => {
			//                         console.log("上传返回");
			// 						var jsonStr=JSON.parse(uploadFileRes.data)
			// 						// console.log(jsonStr)
			// 						// console.log(uploadFileRes.data)
			// 						that.imgList.push({url: jsonStr.data[0]});
			// 						console.log(that.imgList)
			//                         // 处理上传成功后的逻辑
			//                         // 可以在这里更新图片或者其他操作
			//                     }
			//                 });
			//             }
			//         }
			//     });
			// },

			

		}
	}
</script>

<style lang="scss" scoped>
	::v-deep.u-action-sheet__item-wrap {
			overflow: auto;
			max-height: 80vh;
		}
	.categoryPart{
		background-color: white;
		// background-color: #d841c7;
		padding: 34rpx;
		margin-top: 20rpx;
	}
	.connectionPart{
		.select-connection-time{
			// background-color: #d8fcff;
			font-size: 30rpx;
			font-weight: 500;
			height: 50rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			.select-time{
				background-color: #f8f8f7;
				// background-color: blue;
				color: #000000;
				display: flex;
				letter-spacing: 2rpx;
				// width: 100rpx;
				justify-content: center;
				border-radius: 20rpx;
				padding-left: 20rpx;
				
			}
		}
		.connection-way{
			font-size: 30rpx;
			font-weight: 500;
			display: flex;
			align-items: center;
		}
		.connection-tip{
			color: #a6a6a6;
		}
	}
	
	.general-category-list{
		margin-bottom: 12rpx;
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
	

	
	.overlay {
	  position: fixed;
	  top: 0;
	  left: 0;
	  width: 100%;
	  height: 100%;
	  background-color: rgba(255, 255, 255, 0.5); /* 半透明黑色遮罩 */
	  z-index: 1000; /* 确保在最上层 */
	}
	
	.release {
		// padding: 36rpx;
		background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
		background-size: 100% 100%;
		// margin-bottom: 20rpx;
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
		.notice-img {
			height: 300rpx;
			width: 300rpx;
		}

		.bottom-handle {
			border-top: 0px solid $uni-border-color1;
			position: fixed;
			left: 0;
			right: 0;
			bottom: 0;
			height: 60rpx;
			background-color: #fff;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.submit-button{
			// position: fixed;
			// bottom: 0rpx;
			// width: 100%;
			margin-top: 60rpx;
			font-weight: 500;
			// font-size: 34rpx;
			// margin-bottom: 100rpx;
			// margin-left: 0rpx;
			// margin-top: 20rpx;
			// background-color: #3567cf;
		}
		.descriptionPart{
			// background-color: #d8fcff;
			margin-top: 10rpx;
			// display: flex;
			// align-items: center;
			.descriptionPart-row1{
				display: flex;
				justify-content: center;
				letter-spacing: 2rpx;
				color: #c0c1c0;
				.communityCovenants{
					color: #93b4db;
				}
				
			}
			.descriptionPart-row2{
				margin-top: 10rpx;
				display: flex;
				justify-content: center;
				color: #c0c1c0;
			}
			.descriptionPart-row3{
				display: flex;
				justify-content: center;
				color: #c0c1c0;
			}
		}
		
	}
	.release-card{
		// background-color: #FFFFFF;
		// background-color: #d8fcff;
		// padding: 20rpx;
		border-radius: 10rpx;
		margin-bottom: 140rpx;
	}
</style>
