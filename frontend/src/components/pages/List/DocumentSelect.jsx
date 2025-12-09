import { Link } from 'react-router';

import DocSelectionCard from "../../templates/DocSelectionCard"
import PageTitle from "../../templates/PageTitle"

function DocumentSelect() {




  return (<>
    <PageTitle main={'Document Selection'} icon={'fa fa-files'} subTitle={'Select what type of file to access'} />
    <div className="doc-selection">

    <DocSelectionCard name={'Document Type'} path={'/doctypes'}/>
    <DocSelectionCard name={'Files'} path={'/files'}/>
    <DocSelectionCard name={'Documents'} path={'/documents'}/>
    <DocSelectionCard name={'Rent Contracts'} path={'/rentcontracts'}/>
    </div>
  </>)
}

export default DocumentSelect