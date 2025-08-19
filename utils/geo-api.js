const API_URL = 'https://geo-api-cache.wzbcfcsq.cn/query/geo';

// 默认地图位置和缩放级别
const DEFAULT_MAP_CONFIG = {
    latitude: "27.914463040569793",
    longitude: "120.68634873101491",
    scale: 16.5,
    enableSatellite: false
};

const request = (timeout = 10000) => {
    return new Promise((resolve, reject) => {
        const requestTask = wx.request({
            url: API_URL,
            method: 'GET',
            success: (res) => {
                resolve(res);
            },
            fail: (err) => {
                console.error('请求失败:', err);
                reject(err);
            }
        });
        setTimeout(() => {
            try {
                requestTask.abort();
                reject(new Error('请求超时'));
            } catch (e) {
                console.error('中止请求失败:', e);
            }
        }, timeout);
    });
};

const getBusLocations = async () => {
    try {
        const response = await request();

        if (!response || !response.data) {
            throw new Error('API响应数据为空');
        }

        if (response.data.ok && response.data.data.code === 1000) {
            return response.data.data.data;
        } else {
            throw new Error(response.data.message || response.data.data.msg || '获取巴士位置失败');
        }
    } catch (error) {
        console.error('获取巴士位置失败:', error);
        throw error;
    }
};

module.exports = {
    DEFAULT_MAP_CONFIG,
    getBusLocations
}; 