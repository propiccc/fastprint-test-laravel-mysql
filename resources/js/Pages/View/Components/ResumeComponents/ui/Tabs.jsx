import React from 'react'

const Tabs = ({ className = '', ...props }) => {
  return (
    <div
      className={`tabs ${className}`}
      {...props}
    />
  )
}

const TabsList = ({ className = '', ...props }) => {
  return (
    <div
      className={`tabs tabs-bordered ${className}`}
      {...props}
    />
  )
}

const TabsTrigger = ({ className = '', ...props }) => {
  return (
    <a
      role="tab"
      className={`tab ${className}`}
      {...props}
    />
  )
}

const TabsContent = ({ className = '', ...props }) => {
  return (
    <div
      role="tabpanel"
      className={`${className}`}
      {...props}
    />
  )
}

export default Tabs
export { Tabs, TabsList, TabsTrigger, TabsContent }
