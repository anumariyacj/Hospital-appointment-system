import { useEffect, useState } from 'react';
import './detail.css';
import { useParams } from 'react-router-dom';
import axios from '../../utilis/axios';

const DocDetails = () => {
  const [detail, setdetail] = useState({});
  const { id } = useParams();

  const getDetails = async () => {
    const response = await axios.get('/doctor/' + id);
    setdetail(response.data);
  };

  useEffect(() => {
    getDetails();
  }, [id]);
  return (
    <>
      <div className="doc-details">
        <div className="doc-image">
          <img src={detail.image} alt="" />
          <p className="name">{detail.fullname}</p>
          <p className="job">{detail.job}</p>
          <p className="degree">{detail.degree}</p>
          <p className="area">
            <h5>Speciality:{detail.area}</h5>
          </p>
          <p className="opd">
            <h5>OPD Days:{detail.opd}</h5>
          </p>
        </div>
        <div className="detail">
          <h2>Overview</h2>
          <p className="description">{detail.description}</p>
        </div>
        <hr />
        <p className="speciality">
          <h4>Area of Expertise</h4>
          {detail.speciality}
        </p>
        <hr />
        <p className="qualification">
          <h4>Qualification</h4>
          {detail.qualification}
        </p>
        <hr />
        <div className="experience">
          <p className="experience">
            <p>Experience:{detail.experience}</p>
            <p>Place:{detail.place}</p>
            <p>Language Known:{detail.language}</p>
          </p>
        </div>
      </div>
    </>
  );
};

export default DocDetails;
