import { View, Text } from 'react-native'
import React, { Component } from 'react'
import MapView, { Marker, Polygon, Polyline, Circle} from 'react-native-maps';

class App extends Component {
  render() {
    return (
      <View style={{ flex: 1 }}>
        <MapView 
          style={{flex: 1}}
          zoomControlEnabled={true}
          initialRegion={{
            latitude: 0.92092,
            longitude: 104.454056,
            latitudeDelta: 0.04,
            longitudeDelta: 0.04,
            }}>

          <Marker
            coordinate={{latitude : 0.92089, longitude: 104.45392}}
            title={'Kampus STTI Tanjungpinang'}
            description={'Jl.Pompa Air No.28, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/rsz_stti.png')}
          />
            <Polygon 
            coordinates = {[
              {latitude: 0.9208769590370773, longitude: 104.45408270859798},
              {latitude: 0.920974607715303, longitude : 104.45408540184299},
              {latitude: 0.9209786305090057, longitude : 104.45400761778272},
              {latitude: 0.9210597568474844, longitude : 104.45401029999168},
              {latitude: 0.9210724956938576, longitude : 104.4537165981089},
              {latitude:  0.920951141418683, longitude : 104.45371123369094},
              {latitude:  0.9209477890905889, longitude : 104.45376152510923},
              {latitude:  0.920890129046733, longitude : 104.45376085455699},
            ]}
            strokeColor= "green"
            filcolor="rgba (255,0,0,0.1)"
            strokeWidth= {1}
            />
            <Polyline 
            coordinates = {[
              {latitude: 0.9214901837501677, longitude: 104.45423338127766},
              {latitude: 0.9208872094654559, longitude : 104.4541776158743},
              {latitude: 0.9209096548339077, longitude : 104.45408776925439},
            ]}
            strokeColor= "red"
            filcolor="rgba (255,0,0,0.5)"
            strokeWidth= {7}
            />
            <Circle
              center={{
                latitude: 0.9209794286031875,
                longitude: 104.45388078030486,
              }}
              radius= {25}
              strokeColor= "#000"
              filcolor= "rgba(255,0,0,0.2)"
              strokeWidth={3}
              />
            <Marker
            coordinate={{latitude : 0.928921411110548, longitude: 104.43889397734526}}
            title={'Tugu Daun sirih Emas'}
            description={'Jl.HangTuah, Kota Tanjungpinang, Kepulauan Riau'}
            />


            <Marker // 5 lokasi SD 
            coordinate={{latitude : 0.9167609934544546, longitude: 104.44712851936315}}
            title={'SDN 011 TanjungPinang Barat'}
            description={'Jl.Soekarno Hatta, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/sd.png')}
            />
             <Marker
            coordinate={{latitude : 1.0402966124379267, longitude: 104.39901841195552}}
            title={'SDN 005 Teluk Bintan'}
            description={'Jl. Penaga, Kabupaten Bintan, Kepulauan Riau'}
            image= {require('./assets/sd.png')}
            />
             <Marker
            coordinate={{latitude : 0.9959559897740874, longitude: 104.61831907409484}}
            title={'SDN 002 Gunung Kijang'}
            description={'Jl.Wisata Bahari, Kabupaten Bintan, Kepulauan Riau'}
            image= {require('./assets/sd.png')}
            />
             <Marker
            coordinate={{latitude : 0.9801654067258911, longitude: 104.56203942803914}}
            title={'SDN 002 Toapaya'}
            description={'Jl.Raya Kawal, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/sd.png')}
            />
             <Marker
            coordinate={{latitude : 1.0685351107473524, longitude: 104.4810295936329}}
            title={'SDN 001 Teluk Bintan'}
            description={'Jl.Tok Bidin, Bintan Buyu, Kabupaten Bintan, Kepulauan Riau'}
            image= {require('./assets/sd.png')}
            />



            <Marker
            coordinate={{latitude : 0.9084368581038247, longitude: 104.48034535052919}}
            title={'SMPN 2 TanjungPinang'}
            pinColor={'green'}
            description={'Jl.Kuantan, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/rsz_smp.png')}
            />
             <Marker
            coordinate={{latitude : 1.124039607516946, longitude: 104.43624216619015}}
            title={'SMPN 8 Bintan'}
            pinColor={'green'}
            description={'km.54 Tlk.Sebong, sri bintan'}
            image= {require('./assets/rsz_smp.png')}
            />
             <Marker
            coordinate={{latitude : 1.1909008746385925, longitude: 104.56013703456166}}
            title={'SMPN 10 Bintan'}
            pinColor={'green'}
            description={'Jl.Beringin, Berakit, Kabupaten Bintan, Kepulauan Riau'}
            image= {require('./assets/rsz_smp.png')}
            />
             <Marker
            coordinate={{latitude : 0.9326289925388835, longitude: 104.51727496488155}}
            title={'SMPN 16 TanjungPinang Timur'}
            pinColor={'green'}
            description={'Jl.Hang Tuah, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/rsz_smp.png')}
            />
             <Marker
            coordinate={{latitude : 1.0148314274068886, longitude: 104.61074730225046}}
            title={'SMPN 5 Bintan'}
            pinColor={'green'}
            description={'Jl.Kawal, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/rsz_smp.png')}
            />



            <Marker
            coordinate={{latitude : 0.9601215164000222, longitude: 104.44351724468126}}
            title={'SMAN 6 TanjungPinang'}
            pinColor={'#758694'}
            description={'Jl.Senggarang, Kota Tanjungpinang, Kepulauan Riau'}
            //image= {require('./assets/rsz_stti.png')}
            />
             <Marker
            coordinate={{latitude : 0.8927879312455569, longitude: 104.58778410406353}}
            title={'SMAN 1 Bintan Timur'}
            pinColor={'#758694'}
            description={'Jl.Sungai Lekop, Kabupaten Bintan, Kepulauan Riau'}
            //image= {require('./assets/rsz_stti.png')}
            />
             <Marker
            coordinate={{latitude : 0.94568250015537, longitude: 104.50686279271163}}
            title={'SMAN 7 TanjungPinang'}
            pinColor={'#758694'}
            description={'Jl.Kp Sungai Carang, Kota Tanjungpinang, Kepulauan Riau'}
            //image= {require('./assets/rsz_stti.png')}
            />
             <Marker
            coordinate={{latitude : 1.0218835021970432, longitude: 104.49664203172055}}
            title={'SMAN 1 Teluk Bintan'}
            pinColor={'#758694'}
            description={'Jl.Pendidikan, kabupaten Bintan, Kepulauan Riau'}
            //image= {require('./assets/rsz_stti.png')}
            />
             <Marker
            coordinate={{latitude : 1.1173302183439173, longitude: 104.24338689149116}}
            title={'SMAN 1 Bintan Utara'}
            pinColor={'#758694'}
            description={'Jl.Panca Marga, Kabupaten Bintan, Kepulauan Riau'}
            //image= {require('./assets/rsz_stti.png')}
            />



            {/* Lokasi Wisata */}
          <Marker
            coordinate={{
              latitude: 0.9041910935578586,
              longitude: 104.50689744206014,
            }}
            title={'ARECA WATER PARK'}
            description={
              'Batu IX, Kec. Tanjungpinang Tim., Kota Tanjung Pinang, Kepulauan Riau '
            }
            image= {require('./assets/pin.png')}
          />
          <Polygon
            coordinates={[
              {latitude: 0.9039038259310925, longitude: 104.50693771035864},
              {latitude: 0.9039239400015997, longitude: 104.50690619439776},
              {latitude: 0.9038426585052455, longitude: 104.50685863655985},
              {latitude: 0.9037722592425284, longitude: 104.50697933599344},
              {latitude: 0.9039975368127728, longitude: 104.50710808210415},
              {latitude: 0.9040686065165373, longitude: 104.50698738262656},
              {latitude: 0.9040793340216645, longitude: 104.50699140594453},
              {latitude: 0.9041658244881955, longitude: 104.50684388442089},
              {latitude: 0.904085368216999, longitude: 104.50679828685726},
              {latitude: 0.9039988777356007, longitude: 104.50694446726835},
              {latitude: 0.9039774227273571, longitude: 104.50698067710671},
            ]}
            strokeColor="red"
            fillColor="rgba(255,0,0,0.5)"
            strokeWidth={3}
          />

          <Marker
            coordinate={{
              latitude: 1.1576681310215602,
              longitude: 104.32838451304644,
            }}
            title={'Paradise At Treasure Bay'}
            description={
              'Treasure bay, Kawasan Pariwisata, Jl. Raja H No.Km, RW.01, Sebong Lagoi, Kec. Tlk. Sebong, Kabupaten Bintan, Kepulauan Riau '
            }
            image= {require('./assets/pin.png')}
          />
          <Polygon
            coordinates={[
              {latitude: 1.1583500603252712, longitude: 104.32797549938101},
              {latitude: 1.1584421261993743, longitude: 104.32869791009931},
              {latitude: 1.157238788283627, longitude: 104.32872741318657},
              {latitude: 1.1573325677189943, longitude: 104.32795371365522},
            ]}
            strokeColor="red"
            fillColor="rgba(255,0,0,0.5)"
            strokeWidth={3}
          />

          <Marker
            coordinate={{
              latitude: 1.0717307834506553,
              longitude: 104.42934681546366,
            }}
            title={'deBintan Villa'}
            description={
              'Jl. Lintas Barat Tanjung Pinang - Tanjung Uban Km. 34 Gunung Bintan Bintan Utara, Bintan Buyu, Kec. Tlk. Bintan, Kabupaten Bintan, Kepulauan Riau'
            }
            image= {require('./assets/pin.png')}
          />
          <Polygon
            coordinates={[
              {latitude: 1.0695821035324369, longitude: 104.42898581233764},
              {latitude: 1.072547072030059, longitude: 104.42801776888713},
              {latitude: 1.0727548310698725, longitude: 104.42991109632457},
              {latitude: 1.0711090148392264, longitude: 104.4307057355637},
            ]}
            strokeColor="red"
            fillColor="rgba(255,0,0,0.5)"
            strokeWidth={3}
          />

          <Marker
            coordinate={{
              latitude: 1.0138086502426862,
              longitude: 104.32210292656139,
            }}
            title={'Gurun Pasir Bintan'}
            description={
              'Jl. Raya Busung, Busung, Kec. Seri Kuala Lobam, Kabupaten Bintan, Kepulauan Riau '
            }
            image= {require('./assets/pin.png')}
          />
          <Polygon
            coordinates={[
              {latitude: 1.013510205085944, longitude: 104.32255449348467},
              {latitude: 1.0133538317201876, longitude: 104.32206473417455},
              {latitude: 1.0137281154963453, longitude: 104.32186971948431},
              {latitude: 1.0139420401579249, longitude: 104.32217356002715},
            ]}
            strokeColor="red"
            fillColor="rgba(255,0,0,0.5)"
            strokeWidth={3}
          />
          
          <Marker
            coordinate={{
              latitude: 1.0513728131620503,
              longitude: 104.23131506695256,
            }}
            title={'Sunset Beach, Tanjung Uban Selatan'}
            description={
              'Jl. Tj Uban, Kabupaten Bintan, Kepulauan Riau '
            }
            image= {require('./assets/pin.png')}
          />
          <Polygon
            coordinates={[
              {latitude: 1.051198806043332, longitude: 104.23139725448497},
              {latitude: 1.051344742226194, longitude: 104.23152918054883},
              {latitude: 1.0514429684982642, longitude: 104.23129760820423},
              {latitude: 1.0513503551561099, longitude: 104.23116568214127},
            ]}
            strokeColor="red"
            fillColor="rgba(255,0,0,0.5)"
            strokeWidth={3}
          />

          {/* Circle dan Marker(radius 10) lokasi rumah */}
          <Marker
            coordinate={{latitude : 0.9108794782559457, longitude: 104.45498671676205}}
            title={'Rumah Deri'}
            description={'Jl.Ir.Sutami gg.akasia, Kota Tanjungpinang, Kepulauan Riau'}
            image= {require('./assets/home.png')}
          />
          <Circle
            center={{
              latitude: 0.9108794782559457,
              longitude: 104.45498671676205,
            }}
            radius={10}
            strokeColor="red"
            fillColor="rgba(255,0,0,0.5)"
            strokeWidth={3}
          />
           <Polyline 
            coordinates = {[
              {latitude: 0.91079062017903, longitude: 104.45510380107226},
              {latitude: 0.9111826889386889, longitude : 104.45530153537553},
              {latitude: 0.9112642960816697, longitude : 104.45515788863712},
              {latitude: 0.9117327044453298, longitude : 104.45537157207626},
              {latitude: 0.9125435858815673, longitude : 104.45384519694929},
              {latitude: 0.9130473451342341, longitude : 104.45357841967486},
              {latitude: 0.914018309257371, longitude: 104.45375545025178},
              {latitude: 0.91447378438254, longitude: 104.45340714983408},
              {latitude: 0.9150747500786902, longitude: 104.45237762149945},
              {latitude: 0.9167168660590711, longitude: 104.45164684346798},
              {latitude: 0.9182806390704671, longitude: 104.4531669966838},
              {latitude: 0.9205318488620242, longitude: 104.45334421549659},
              {latitude: 0.9231503377603594, longitude: 104.4531956295187},
              {latitude: 0.922713923077738, longitude: 104.45358566771061},
              {latitude: 0.92177609559991, longitude: 104.45397570590251},
              {latitude: 0.9215068183576554, longitude: 104.45424501798739}
            ]}
            strokeColor= "red"
            filcolor="rgba (255,0,0,0.5)"
            strokeWidth= {7}
            />
        </MapView>
      </View>
    );
  }
}
export default App
