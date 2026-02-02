import jobs from './dummydata'

export const fetchJobs = (delay = 700) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([...jobs])
    }, delay)
  })

export const fetchJobById = (id, delay = 500) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const job = jobs.find(j => j.id === Number(id))
      resolve(job || null)
    }, delay)
  })
