import './Templates.css'

function PageTitle({main, subTitle, icon}) {
    return (
        <>
        <div className="page-title">
            <h1>
                {icon && <i className={icon}></i>}
                {main}
            </h1>
            <h2>{subTitle}</h2>
            <hr />
        </div>
        </>
    )
}

export default PageTitle