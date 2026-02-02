import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Create from '../../../Components/Button/Create'
import Update from '../../../Components/Button/Update'
import Cancel from '../../../Components/Button/Cancel'
import toast from 'react-hot-toast';
import FormLoading from '../../../Components/Loading/FormLoading';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const Form = ({ DataEdit, setFormToggle, Type }) => {


    const queryClient = useQueryClient();
    // ? Data
    const [Errors, setErrors] = useState(null);

    // ? Loading Data
    const [Loading, setLoading] = useState(false);

    // ? Form Input
    const [formData, setFormData] = useState({
        username: DataEdit?.name ?? "",
        email: DataEdit?.email ?? "",
        password: DataEdit?.password ?? "",
        password_confirmation: DataEdit?.password_confirmation ?? "",
    });


    const submitMutation = useMutation({
        mutationFn: async () => {
            const dataForm = new FormData();
            let url = '/api/v1/user/store';

            if (Type === 'update') {
                url = `/api/v1/user/${DataEdit.uuid}/update`;
                dataForm.append('_method', 'PUT');
            }

            if (Type === 'create' && formData.password !== formData.password_confirmation) {
                throw {
                    validation: {
                        password: ['Password Confirmation Must Be A Same.']
                    }
                };
            }

            dataForm.append('username', formData?.username ?? null);
            dataForm.append('email', formData?.email ?? null);
            dataForm.append('password', formData?.password ?? null);
            dataForm.append('password_confirmation', formData?.password_confirmation ?? null);

            const res = await axios.post(url, dataForm);
            return res.data;
        },
        onSuccess: (data) => {
            toast.success(data?.message ?? "Success");
            setFormData({})
            setFormToggle(false)
            queryClient.invalidateQueries(['users']);
        },
        onError: (error) => {
            console.log(error);
            if (error?.validation) {
                setErrors(error.validation);
            } else if (error.response?.data?.res?.code === 422) {
                setErrors(error.response.data.data);
            }
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    });

    const HandleSubmit = (e) => {
        e.preventDefault();
        setErrors(null);
        submitMutation.mutate(formData);
    };

    // ? Function
    const HandleInputChange = (e) => {
        var key = e.target.name
        var value = e.target.value
        setFormData(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const CloseForm = () => {
        setFormData({});
        toast.success("test");
        setFormToggle(false)
    }

    // ? Effect

    return (
        <>
            <form onSubmit={HandleSubmit} className='w-full relative'>
                <div className="flex justify-between border-b-[1px] border-gray-200 bg-neutral-100 bg-white text-black rounded-t-sm px-5 p-2 items-center">
                    <span className="font-semibold">Users Form</span>
                </div>
                <div className='bg-white'>
                    {submitMutation.isPending && (<FormLoading />)}
                    <div className="flex flex-wrap gap-2 xl:flex-row w-full px-5 py-2">
                        <div className="flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1">
                            <label className='font-semibold text-sm' htmlFor="username">Username <span className='font-semibold text-red-600'>*</span></label>
                            <input
                                id='username'
                                type="text"
                                name='username'
                                value={formData?.username ?? ""}
                                placeholder='Enter username'
                                autoComplete='off'
                                onChange={HandleInputChange}
                                className={`px-2 py-1 border  ${Errors?.username ? 'border-red-700' : 'border-gray-400'} rounded-sm focus:outline-blue-700 focus:outline-1`}
                            />
                            {Errors?.username ? (
                                <div className="text-red-700 px-2">
                                    {Errors?.username?.map((item, index) => (
                                        <li className='text-sm'>{item}</li>
                                    ))}
                                </div>
                            ) : null}
                        </div>
                        <div className="flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1">
                            <label className='font-semibold text-sm' htmlFor="email">Email <span className='font-semibold text-red-600'>*</span></label>
                            <input
                                id='email'
                                type="text"
                                name='email'
                                value={formData?.email ?? ""}
                                placeholder='Enter Email'
                                autoComplete='off'
                                onChange={HandleInputChange}
                                className={`px-2 py-1 border  ${Errors?.email ? 'border-red-700' : 'border-gray-400'} rounded-sm focus:outline-blue-700 focus:outline-1`}
                            />
                            {Errors?.email ? (
                                <div className="text-red-700 px-2">
                                    {Errors?.email?.map((item, index) => (
                                        <li className='text-sm'>{item}</li>
                                    ))}
                                </div>
                            ) : null}
                        </div>
                        <div className="flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1">
                            <label className='font-semibold text-sm' htmlFor="password">Password <span className='font-semibold text-red-600'>*</span></label>
                            <input
                                id='password'
                                type="text"
                                name='password'
                                value={formData?.password ?? ""}
                                placeholder='Enter Password'
                                autoComplete='off'
                                onChange={HandleInputChange}
                                className={`px-2 py-1 border  ${Errors?.password ? 'border-red-700' : 'border-gray-400'} rounded-sm focus:outline-blue-700 focus:outline-1`}
                            />
                            {Errors?.password ? (
                                <div className="text-red-700 px-2">
                                    {Errors?.password?.map((item, index) => (
                                        <li className='text-sm'>{item}</li>
                                    ))}
                                </div>
                            ) : null}
                        </div>
                        <div className="flex flex-col md:w-[15rem] xl:w-1/6 gap-y-1">
                            <label className='font-semibold text-sm' htmlFor="password_confirmation">Password Confirmation <span className='font-semibold text-red-600'>*</span></label>
                            <input
                                id='password_confirmation'
                                type="text"
                                name='password_confirmation'
                                value={formData?.password_confirmation ?? ""}
                                placeholder='Enter Password Confirmation'
                                autoComplete='off'
                                onChange={HandleInputChange}
                                className={`px-2 py-1 border  ${Errors?.password ? 'border-red-700' : 'border-gray-400'} rounded-sm focus:outline-blue-700 focus:outline-1`}
                            />
                            {Errors?.password ? (
                                <div className="text-red-700 px-2">
                                    {Errors?.password?.map((item, index) => (
                                        <li className='text-sm'>{item}</li>
                                    ))}
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
                <div className="divider my-0 bg-white"></div>
                <div className="flex gap-x-1 bg-white text-black mb-1 rounded-b-sm px-5 pb-2">
                    <Cancel onClick={() => CloseForm(false)} />
                    {Type == 'create' && (<Create />)}
                    {Type == 'update' && (<Update />)}
                </div>
            </form>
        </>
    )
}

export default Form
