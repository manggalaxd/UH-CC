import json
import boto3

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('fachri-manggala')

HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS'
}

def lambda_handler(event, context):
    method = event['httpMethod']
    path   = event['path']

    # WAJIB: handle preflight OPTIONS
    if method == 'OPTIONS':
        return {'statusCode': 200, 'headers': HEADERS, 'body': ''}

    if method == 'GET' and path == '/siswa':
        response = table.scan()
        return {
            'statusCode': 200,
            'headers': HEADERS,
            'body': json.dumps(response['Items'], default=str)
        }

    elif method == 'POST' and path == '/siswa':
        data = json.loads(event['body'])
        table.put_item(Item=data)
        return {
            'statusCode': 200,
            'headers': HEADERS,
            'body': json.dumps({'message': 'Siswa disimpan'})
        }

    elif method == 'DELETE' and path.startswith('/siswa/'):
        nis = path.split('/')[-1]
        table.delete_item(Key={'NIS': nis})
        return {
            'statusCode': 200,
            'headers': HEADERS,
            'body': json.dumps({'message': 'Siswa dihapus'})
        }

    return {
        'statusCode': 400,
        'headers': HEADERS,
        'body': json.dumps({'message': 'Invalid request'})
    }