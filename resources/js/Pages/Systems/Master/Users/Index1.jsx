import React, { useEffect, useState } from 'react'
import Edit from '../../../Components/Button/Edit';
import Delete from '../../../Components/Button/Delete';
import Add from '../../../Components/Button/Add';
import TableLoading from '../../../Components/Loading/TableLoading';
import NoDataTable from '../../../Components/NoDataTable';
import axios from 'axios';
import Swal from 'sweetalert2';
import Form from './Form';
import toast from 'react-hot-toast';
import moment from 'moment';
import { FolderIcon, FunnelIcon, PencilSquareIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/solid';
import { useQuery } from '@tanstack/react-query';

const Index = () => {
    const [Block, setBlock] = useState(false);
    const [EditBlock, setEditBlock] = useState(false);

    // ? Data
    const [Search, setSearch] = useState("");


    // ? Form Data
    const [FormToggle, setFormToggle] = useState(false);
    const [Type, setType] = useState('create');
    const [DataEdit, setDataEdit] = useState(null);

    // ? Paginate Data
    const [Paginate, setPaginate] = useState({
        limit: 10,
        search: "",
        page: 1,
        filter: {}
    });


    // ? Function
    const getDataTable = async (data) => {
        // var url = url == null ? '/api/v1/user?' + `limit=${Paginate.limit}&search=${Paginate.search}` : '/api' + url.split('/api')[1] + `&limit=${Paginate.limit}&search=${Paginate.search}`;
        var url = '/api/v1/user?' + `page=${Paginate.page}&limit=${Paginate.limit}&search=${Paginate.search}`
        const res = await axios.get(url);
        return res.data
    }

    const HandleCreate = () => {
        setType('create');
        setFormToggle(true);
        setDataEdit(null);
    }

    // const HandleSearch = (e) => {
    //     var value = e.target.value;
    //     var debounce = setTimeout(() => {
    //         setPaginate(prev => ({ ...prev, search: value }))
    //     }, 400)
    //     return () => clearTimeout(debounce)
    // }

    const getDataEdit = async (uuid) => {

        if (EditBlock) return;

        setFormToggle(false);
        setEditBlock(true);
        const loadingToast = toast.loading('Loading...');

        try {
            const res = await axios.post(`/api/v1/user/${uuid}/show`);
            setDataEdit(res.data.data);

        } catch (error) {

            setDataEdit(null);
            setFormToggle(false);
            toast.error(error.response.data.message);

        } finally {

            setType('update');
            setFormToggle(true);
            setEditBlock(false);
            toast.remove(loadingToast);
        }

    }

    const DeleteData = (uuid) => {
        setBlock(true);
        setFormToggle(false);
        setDataEdit(null);
        var url = `/api/v1/user/${uuid}/delete`
        axios.delete(url).then(res => {
            toast.success(res.data.message);
            getDataTable();
        }).catch(err => {
            toast.error(err?.response?.data?.message);
        }).finally(() => {
            setBlock(true);
        })
    }

    const HandleConfirmDelete = async (uuid) => {
        Swal.fire({
            title: "Apakah Anda Yakin?",
            text: "Tidak Bisa Mengembalikan Data Yang Di Hapus, Jika Sudah Di Hapus!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yaa, Hapus!"
        }).then((result) => {
            if (result.isConfirmed) {
                DeleteData(uuid);
            }
        });
    }

    const { data, isPending, isLoading, isError, refetch } = useQuery({
        queryKey: ['user', Paginate],
        queryFn: () => getDataTable(),
        staleTime: 1000 * 10,
    });


    // ? Effect
    useEffect(() => {
        var debounce = setTimeout(() => {
            setPaginate(prev => ({ ...prev, search: Search, page: 1 }));
        }, 600);
        return () => clearTimeout(debounce);
    }, [Search])

    return (
        <>
            <div className="flex justify-between bg-white text-black border-b-[1px] border-white items-center bg-neutral-100 rounded-t-sm px-4 p-2 my-1">
                <div className="breadcrumbs text-sm">
                    <ul>
                        <li><a>Home</a></li>
                        <li><a>Documents</a></li>
                        <li>Add Document</li>
                    </ul>
                </div>
                {/* {!FormToggle ? (<Add onClick={() => HandleCreate()} />) : null} */}
                {/* <button className='px-2 py-1 text-blue-800 border-blue-800 border-[1px] hover:bg-blue-800 hover:text-white bg-transparent'>Create +</button> */}
                {!FormToggle && (
                    <button onClick={() => HandleCreate()} class="btn btn-sm btn-outline border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white">
                        Create
                        <PlusIcon className='h-[15px] font-bold' />
                    </button>
                )}
            </div>
            {FormToggle ? (<Form Type={Type} DataEdit={DataEdit} setFormToggle={setFormToggle} />) : null}

            <div className='bg-white p-4 h-[calc(100vh-198px)] overflow-y-auto'>
                <div className="flex flex-col">
                    <div className="flex flex-wrap justify-between items-center gap-4">
                        {/* Show dropdown */}
                        <div className="flex items-center gap-2">
                            <label htmlFor="show">Show:</label>
                            <select
                                id="show"
                                className="border border-gray-400 p-1 rounded-md"
                                onChange={(e) =>
                                    setPaginate((el) => ({ ...el, limit: parseInt(e.target.value) }))
                                }
                            >
                                <option value={10} selected={Paginate.limit == 10}>
                                    10
                                </option>
                                <option value={50} selected={Paginate.limit == 50}>
                                    50
                                </option>
                                <option value={100} selected={Paginate.limit == 100}>
                                    100
                                </option>
                            </select>
                        </div>

                        {/* Search */}

                        {/* Filter Button with Dropdown */}
                        <div className="flex gap-x-1">
                            <div className="flex items-center gap-2">
                                <label htmlFor="search">Search:</label>
                                <input
                                    id="search"
                                    type="text"
                                    placeholder="Search"
                                    value={Search}
                                    onChange={(el) => setSearch(prev => (prev = el.target.value))}
                                    className="border px-2 py-1 rounded-sm border-gray-400 w-[150px]"
                                />
                            </div>

                            <div className="dropdown dropdown-end bg-white z-30">
                                <label tabIndex={0} className="btn btn-sm btn-outline btn-primary normal-case gap-2">
                                    <FunnelIcon className='h-[15px]' />
                                    Filter
                                </label>
                                <div
                                    tabIndex={0}
                                    className="dropdown-content z-[1] mt-2 p-4 shadow bg-base-100 rounded-box w-fit border"
                                >
                                    <div className="font-semibold">Filter</div>
                                    <div class="divider my-1"></div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text text-black">Start Date</span>
                                        </label>
                                        <div className="flex mt-1 gap-x-2">
                                            <input
                                                type="date"
                                                className="input input-bordered input-sm"
                                                value={Paginate?.start_date || ""}
                                                onChange={(e) =>
                                                    setPaginate((el) => ({ ...el, start_date: e.target.value }))
                                                }
                                            />
                                            To
                                            <input
                                                type="date"
                                                className="input input-bordered input-sm"
                                                value={Paginate?.start_date || ""}
                                                onChange={(e) =>
                                                    setPaginate((el) => ({ ...el, start_date: e.target.value }))
                                                }
                                            />

                                        </div>
                                    </div>
                                    <div class="divider"></div>
                                    <div className="flex mt-3">
                                        <button
                                            className="btn btn-sm btn-warning text-black"
                                            onClick={() => handleFilterApply()}
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="divider my-1"></div>
                    <div className="overflow-x-auto w-full">

                        <div className="flex w-full py-2">
                            <div className="min-w-full">
                                <div className="w-full overflow-x-auto">
                                    <div className="max-h-[657px] overflow-y-auto">
                                        <table className="min-w-max w-full text-sm text-left text-gray-700 table-sm">
                                            <thead className="sticky top-0 bg-[#101453] text-white z-10">
                                                <tr>
                                                    <th className="py-2 text-center w-[50px] whitespace-nowrap">No.</th>
                                                    <th className="py-2 text-start w-[150px] whitespace-nowrap">Username</th>
                                                    <th className="py-2 text-start w-[200px] whitespace-nowrap">Email</th>
                                                    <th className="py-2 text-start w-[150px] whitespace-nowrap">Created At</th>
                                                    <th className="py-2 text-center w-[150px] whitespace-nowrap">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {isLoading && (
                                                    <TableLoading colSpan={5} />
                                                )}
                                                {!isError && data?.data.data?.map((item, index) => (
                                                    <tr key={index} className="border-b">
                                                        <td className="py-2 text-center whitespace-nowrap">{index + 1}</td>
                                                        <td className="py-2 text-start whitespace-nowrap">{item.name}</td>
                                                        <td className="py-2 text-start whitespace-nowrap">{item.email}</td>
                                                        <td className="py-2 text-start whitespace-nowrap">{moment(`${item.created_at}`).format('MMMM DD YYYY, h:mm:ss')}</td>
                                                        <td className="py-2 text-ceter whitespace-nowrap">
                                                            <div className="flex gap-x-1 justify-center">
                                                                <button className='btn btn-sm btn-outline btn-primary'><FolderIcon className='h-[15px]' /></button>
                                                                <button onClick={() => getDataEdit(item.uuid)} className='btn btn-sm btn-outline btn-warning'><PencilSquareIcon className='h-[15px]' /></button>
                                                                <button className='btn btn-sm btn-outline btn-error'><TrashIcon className='h-[15px]' /></button>
                                                            </div>

                                                        </td>
                                                    </tr>
                                                ))}
                                                {!isLoading && !isPending && data?.data?.data?.length == 0 || isError ? (
                                                    <tr className='border-b'>
                                                        <td colSpan={5} className="py-2 text-center whitespace-nowrap text-md font-semibold">{!isError ? "No Data" : "Someting Wrong!"}</td>
                                                    </tr>
                                                ) : null}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>



                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap justify-between bg-white text-black rounded-b-sm px-3 p-2 items-center">
                <div className="">
                    <span className='text-sm font-semibold'>Page {data?.data?.current_page} of {data?.data?.last_page}</span>
                </div>
                <nav className=''>
                    {data?.data != null ? (
                        <ul className="flex flex-wrap text-sm">
                            <li>
                                <button className="flex items-center justify-center px-2 h-7 leading-tight text-[#00092b] bg-white border border-e-0 border-gray-300 rounded-s-sm hover:bg-[#001664] transition-all duration-500 active:scale-95 hover:text-white">Previous</button>
                            </li>
                            {data?.data?.links?.map((item, index) => (
                                <>
                                    {index != 0 && data?.data?.links?.length - 1 != index ? (
                                        <li key={index}>
                                            <button key={index} onClick={() => setPaginate(prev => ({ ...prev, page: item.url != null ? parseInt(item.label) : prev.page }))} className={`flex items-center justify-center px-2 h-7 leading-tight border border-gray-300 hover:bg-[#001664] transition-all duration-500 active:scale-95 hover:text-white ${item.active ? "bg-[#001664] text-white" : null}`}>{item.label}</button>
                                        </li>
                                    ) : null}
                                </>
                            ))}
                            <li>
                                <button className="flex items-center justify-center px-2 h-7 leading-tight text-[#001664] bg-white border border-gray-300 rounded-e-sm hover:bg-[#001664] transition-all duration-500 active:scale-95 hover:text-white">Next</button>
                            </li>
                        </ul>
                    ) : null}
                </nav>
            </div>
        </>
    )
}

export default Index
