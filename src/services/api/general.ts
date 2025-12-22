import Toast from 'react-native-toast-message';
import instance from './axios';

class ApiCaller {

    axiosInstance = instance;
    route = ''

    constructor(route: string) {
        this.route = route;
    }

    /**
    * Post a property
    * @param {Object} postData email and password
    */
    postData = async (postData: any) => {
        try {
            const result = await this.axiosInstance.post(`/${this.route}`, postData);
            const { data, status } = result;
            return ({ success: [201, 200].includes(status), message: "Resource created successfully", data });
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }

    /**
    * custom post
    * @param {Object} postData email and password
    */
    customPostData = async (route = '', postData: any) => {
        try {
            const result = await this.axiosInstance.post(`/${this.route}${route}`, postData);
            const { data, status } = result;
            return ({ success: [201, 200].includes(status), message: "Resource created successfully", data });
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }

    /**
     * Update a property
     * @param {string} id
     */
    deleteData = async (id: any) => {
        try {
            const result = await this.axiosInstance.delete(`/${this.route}/${id}`);
            return { success: result.status === 200, message: 'Resource deleted successfully!' };
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }

    /**
     * Update a data
     * @param {string} id
     * @param {Object} postData the form data
     */
    updateData = async (id: any, postData: any) => {
        try {
            const result = await this.axiosInstance.patch(`/${this.route}`, postData);
            const { statusText } = result;
            return ({ success: true, message: statusText });
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }

    /**
     * Update a data
     * @param {string} id
     * @param {Object} postData the form data
     */
    putData = async (id: any, postData: any) => {
        try {
            const result = await this.axiosInstance.put(`/${this.route}`, postData);
            const { statusText } = result;
            return ({ success: true, message: statusText });
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }
    
    /**
     * Update a data
     * @param {string} id
     * @param {Object} postData the form data
     */
    patchData = async (id: any, postData: any) => {
        try {
            const result = await this.axiosInstance.patch(`/${this.route}`, postData);
            const { statusText } = result;
            return ({ success: true, message: statusText });
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }

    /**
     * Custom Update a data
     * @param {string} id
     * @param {Object} postData the form data
     */
    customPutData = async (id: any, postData: any) => {
        try {
            const result = await this.axiosInstance.put(`/${this.route}/${id}`, postData);
            const { statusText } = result;
            return ({ success: true, message: statusText });
        } catch (e:any) {
            const errorMessage = e.response?.data?.message;
            return ({ success: false, message: errorMessage });
        }
    }

    /**
     * Gets the list of data
     * @returns Object
     */
    getList = async (filter = { limit: 10000, page: 1, query: '' }) => {
        const { limit, page, query } = filter;
        const queryParams = `limit=${limit}&page=${page}&${query}`
        try {
            // const result = await this.axiosInstance.get(`/${this.route}`);
            const result = await this.axiosInstance.get(`/${this.route}?${queryParams}`);
            const data = result.data || { results: [] };
            return data;
        } catch (e) {
            Toast.show({
                type: 'error',
                text1: 'Something went wrong!',
                text2: 'Please try again after sometime.',
                position: 'top',            
                visibilityTime: 5000,
              })
            return { results: [] };
        }
    }

    /**
     * Gets the list of data
     * @returns Object
     */
    getCustomList = async (url = '', filter = { limit: 10000, page: 1, query: '' }, body={}) => {
        const { limit = 10000, page = 1, query = '' } = filter;
        const queryParams = `limit=${limit}&page=${page}&${query}`
        try {
            // const result = await this.axiosInstance.get(`/${this.route}`);
            const result = await this.axiosInstance.get(`/${this.route}${url}?${queryParams}`, {data: body});
            const data = result.data || { results: [] };
            return data;
        } catch (e) {
            return { results: [] };
        }
    }


    /**
     * Gets the data by id
    * @param {string} id;
     * @returns Object
     */
    getData = async (id: any) => {
        try {
            const result = await this.axiosInstance.get(`/${this.route}/${id}`);
            const { data = null } = result;
            return data;
        } catch (e) {
            return null;
        }
    }

}
export default ApiCaller;