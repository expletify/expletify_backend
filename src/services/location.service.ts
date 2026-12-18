import { injectable } from 'tsyringe';
import { State } from '@data/models/state.model';
import { City } from '@data/models/city.model';
import { v4 as uuidv4 } from 'uuid';

@injectable()
export class LocationService {
  async getStates(): Promise<State[]> {
    await this.ensureSeeded();
    return await State.findAll({
      order: [['name', 'ASC']],
    });
  }

  async getCities(stateId?: string, stateName?: string): Promise<City[]> {
    await this.ensureSeeded();

    if (stateId) {
      return await City.findAll({
        where: { stateId },
        order: [['name', 'ASC']],
      });
    }

    if (stateName) {
      const state = await State.findOne({
        where: { name: stateName },
      });
      if (!state) {
        return [];
      }
      return await City.findAll({
        where: { stateId: state.id },
        order: [['name', 'ASC']],
      });
    }

    return await City.findAll({
      order: [['name', 'ASC']],
    });
  }

  private async ensureSeeded(): Promise<void> {
    try {
      const count = await State.count();
      if (count > 0) return;

      const initialData: { state: string; code?: string; cities: string[] }[] = [
        {
          state: 'Maharashtra',
          code: 'MH',
          cities: [
            'Ahmednagar', 'Akola', 'Amravati', 'Aurangabad', 'Beed', 'Bhandara', 'Buldhana',
            'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna',
            'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded',
            'Nandurbar', 'Nashik', 'Osmanabad', 'Palghar', 'Parbhani', 'Pune', 'Raigad',
            'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Wardha',
            'Washim', 'Yavatmal'
          ],
        },
        {
          state: 'Karnataka',
          code: 'KA',
          cities: [
            'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban',
            'Bidar', 'Chamarajanagar', 'Chikkaballapur', 'Chikkamagaluru', 'Chitradurga',
            'Dakshina Kannada', 'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri',
            'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru', 'Raichur',
            'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayapura', 'Yadgir'
          ],
        },
        {
          state: 'Gujarat',
          code: 'GJ',
          cities: [
            'Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar',
            'Botad', 'Chhota Udaipur', 'Dahod', 'Dang', 'Devbhoomi Dwarka', 'Gandhinagar',
            'Gir Somnath', 'Jamnagar', 'Junagadh', 'Kheda', 'Kutch', 'Mahisagar', 'Mehsana',
            'Morbi', 'Narmada', 'Navsari', 'Panchmahal', 'Patan', 'Porbandar', 'Rajkot',
            'Sabarkantha', 'Surat', 'Surendranagar', 'Tapi', 'Vadodara', 'Valsad'
          ],
        },
        {
          state: 'Goa',
          code: 'GA',
          cities: ['North Goa', 'South Goa'],
        },
        {
          state: 'Delhi',
          code: 'DL',
          cities: [
            'Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'North East Delhi',
            'North West Delhi', 'Shahdara', 'South Delhi', 'South East Delhi', 'South West Delhi', 'West Delhi'
          ],
        },
        {
          state: 'Madhya Pradesh',
          code: 'MP',
          cities: [
            'Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Dewas', 'Satna',
            'Ratlam', 'Rewa'
          ],
        },
        {
          state: 'Rajasthan',
          code: 'RJ',
          cities: [
            'Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner', 'Ajmer', 'Alwar', 'Bhilwara',
            'Sikar', 'Bharatpur'
          ],
        },
        {
          state: 'Tamil Nadu',
          code: 'TN',
          cities: [
            'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
            'Tiruppur', 'Vellore', 'Erode', 'Thoothukudi'
          ],
        },
        {
          state: 'Telangana',
          code: 'TG',
          cities: [
            'Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar', 'Ramagundam',
            'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Suryapet'
          ],
        },
        {
          state: 'Uttar Pradesh',
          code: 'UP',
          cities: [
            'Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj', 'Noida', 'Ghaziabad',
            'Meerut', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur'
          ],
        },
      ];

      for (const item of initialData) {
        const stateId = uuidv4();
        await State.create({
          id: stateId,
          name: item.state,
          code: item.code,
        });

        const cityRecords = item.cities.map((cityName) => ({
          id: uuidv4(),
          stateId: stateId,
          name: cityName,
        }));
        await City.bulkCreate(cityRecords);
      }
    } catch (err) {
      console.error('Error auto-seeding states and cities:', err);
    }
  }
}
