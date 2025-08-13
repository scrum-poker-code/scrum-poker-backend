import {PipelineStage} from 'mongoose';

export function $cheapestLocation(locations: number[]) {
  return [
    {
      $match: {
        locationIds: {
          $in: locations,
        },
        validity: {
          $gt: new Date(),
        },
      } as Record<any, any>,
    },
    {
      $addFields: {
        selectedLocation: {
          $first: {
            $filter: {
              input: '$locationIds',
              as: 'locationId',
              cond: {
                $in: ['$$locationId', locations],
              },
            },
          },
        },
      } as Record<any, any>,
    },
    {
      $unionWith: {
        coll: 'trips',
        pipeline: [
          {
            $match: {
              locationIds: {
                $in: locations,
              },
              validity: {
                $gt: new Date(),
              },
            } as Record<any, any>,
          },
          {
            $addFields: {
              wholePriceObject: {
                $first: {
                  $filter: {
                    input: '$schedules',
                    as: 'item',
                    cond: {
                      $gt: ['$$item.validity', new Date()],
                    },
                    limit: {$min: '$item.price.price'},
                  },
                },
              },
            },
          },
          {
            $addFields: {
              wholePrice: '$wholePriceObject.price.price',
            },
          },
          {
            $addFields: {
              selectedLocation: {
                $first: {
                  $filter: {
                    input: '$locationIds',
                    as: 'locationId',
                    cond: {
                      $in: ['$$locationId', locations],
                    },
                  },
                },
              },
            } as Record<any, any>,
          },
        ],
      },
    },
    {
      $group: {
        _id: '$selectedLocation',
        minPrice: {
          $min: '$wholePrice',
        },
      },
    },
    {
      $project: {
        _id: 0,
        location: '$_id',
        minPrice: 1,
      },
    },
  ] as PipelineStage [];
}
