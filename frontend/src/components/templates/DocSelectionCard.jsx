import './Templates.css'
import { Link } from 'react-router';


import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';

function DocSelectionCard(props) {

  const name = props.name
  const path = props.path


  return (
    <div className="doc-selection">
      <CardGroup>

        <Card style={{ width: '18rem' }}>

          <Card.Body>
            <Card.Title>{name}</Card.Title>
            <Link to={path}>
              <Button variant="primary">Select</Button>
            </Link>
          </Card.Body>
        </Card>
      </CardGroup>
    </div>
  );
}

export default DocSelectionCard