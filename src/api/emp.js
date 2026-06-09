import request from '@/utils/request';

// 获取员工列表
export function getEmpList(name, gender, job) {
    return request({
        url: '/emps/list',
        method: 'get',
        params: {
            name,
            gender,
            job
        }
    });
}
