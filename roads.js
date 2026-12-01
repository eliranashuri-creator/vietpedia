// ויאטפדיה - רשת דרכים מקורבת לציור מסלולים על היבשה (לא ניווט!)
// צמתים: יעדים (לפי id) ונקודות ביניים לאורך הכבישים הראשיים. קשתות: [מ, אל, נקודות ביניים]
window.VP_ROADS={
 n:{ // נקודות ביניים [lng,lat]
  viettri:[105.43,21.30],yenbai:[104.87,21.72],baoyen:[104.42,22.15],laocai:[103.98,22.46],
  tuyen:[105.22,21.82],vinhtuy:[104.95,22.27],thainguyen:[105.84,21.59],backan:[105.83,22.15],cbcity:[106.25,22.67],
  baolac:[105.67,22.95],meovac:[105.41,23.16],bacha:[104.29,22.54],xinman:[104.49,22.63],
  haiduong:[106.33,20.94],uongbi:[106.78,21.02],hlcity:[107.08,20.96],
  phuly:[105.92,20.54],thanhhoa:[105.78,19.81],vinh:[105.68,18.68],hatinh:[105.90,18.34],kyanh:[106.29,18.07],donghoi:[106.60,17.47],
  dongha:[107.10,16.82],langco:[108.07,16.25],haivan:[108.14,16.16],
  tamky:[108.48,15.57],quangngai:[108.80,15.12],ducpho:[108.93,14.80],bongson:[109.02,14.43],
  tuyhoa:[109.29,13.09],songcau:[109.20,13.45],ninhhoa:[109.12,12.49],camranh:[109.12,11.93],phanrang:[108.98,11.57],
  khanhvinh:[108.90,12.27],donduong:[108.60,11.80],dilinh:[108.07,11.58],baoloc:[107.80,11.55],
  phanthiet:[108.10,10.93],hamtan:[107.75,10.72],daugiay:[107.20,10.95],bienhoa:[106.84,10.95],
  mytho:[106.36,10.36],vinhlong:[105.97,10.25]},
 e:[
  ['hanoi','viettri'],['viettri','yenbai'],['yenbai','baoyen'],['baoyen','laocai'],['laocai','sapa'],
  ['laocai','bacha'],['bacha','xinman'],['xinman','hagiang'],
  ['hanoi','tuyen'],['tuyen','vinhtuy'],['vinhtuy','hagiang'],
  ['hanoi','thainguyen'],['thainguyen','backan'],['backan','cbcity'],['cbcity','caobang'],
  ['hagiang','meovac'],['meovac','baolac'],['baolac','cbcity'],
  ['hanoi','haiduong'],['haiduong','uongbi'],['uongbi','hlcity'],['hlcity','halong',1],
  ['hanoi','phuly'],['phuly','ninhbinh'],['ninhbinh','thanhhoa'],['ninhbinh','haiduong'],
  ['thanhhoa','vinh'],['vinh','hatinh'],['hatinh','kyanh'],['kyanh','donghoi'],['donghoi','phongnha'],
  ['donghoi','dongha'],['dongha','hue'],['hue','langco'],['langco','haivan'],['haivan','danang'],
  ['danang','hoian'],['hoian','tamky'],['danang','tamky'],['tamky','quangngai'],['quangngai','ducpho'],['ducpho','bongson'],['bongson','quynhon'],
  ['quynhon','songcau'],['songcau','tuyhoa'],['tuyhoa','ninhhoa'],['ninhhoa','nhatrang'],['nhatrang','camranh'],['camranh','phanrang'],
  ['nhatrang','khanhvinh'],['khanhvinh','dalat'],['phanrang','donduong'],['donduong','dalat'],
  ['dalat','dilinh'],['dilinh','baoloc'],['baoloc','daugiay'],['dilinh','phanthiet'],
  ['phanrang','phanthiet'],['phanthiet','muine'],['phanthiet','hamtan'],['hamtan','daugiay'],['daugiay','bienhoa'],['bienhoa','hcmc'],
  ['hcmc','mytho'],['mytho','vinhlong'],['vinhlong','mekong']]
};
